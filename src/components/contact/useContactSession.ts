"use client";

import { useEffect, useState } from "react";
import { MAX_TOKEN_AGE_MS, MIN_SUBMIT_MS } from "@/lib/contact/shared";

type Session = {
  formToken: string | null;
  turnstileSiteKey?: string;
};

export function useContactSession(active: boolean) {
  const [session, setSession] = useState<Session>();
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);

  function retry() {
    setFailed(false);
    setReady(false);
    setSession(undefined);
  }

  useEffect(() => {
    if (!active || session || failed) return;
    const controller = new AbortController();
    const { signal } = controller;

    async function load() {
      try {
        const response = await fetch("/api/contact", { cache: "no-store", signal });
        if (!response.ok) throw new Error("Could not start contact session");
        const data: Session = await response.json();
        if (!signal.aborted) setSession(data);
      } catch {
        if (!signal.aborted) setFailed(true);
      }
    }

    void load();
    return () => controller.abort();
  }, [active, session, failed]);

  useEffect(() => {
    if (!session?.formToken) return;
    const enable = setTimeout(() => setReady(true), MIN_SUBMIT_MS);
    // Renew early for slow writers, without polling while the form is offscreen.
    const renew = setTimeout(retry, MAX_TOKEN_AGE_MS - 60_000);
    return () => {
      clearTimeout(enable);
      clearTimeout(renew);
    };
  }, [session]);

  return { session, failed, ready, retry };
}
