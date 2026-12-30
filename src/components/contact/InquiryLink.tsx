"use client";

import { ArrowDownRight } from "lucide-react";

export function InquiryLink({ subject, label }: { subject: string; label: string }) {
  function prefill() {
    const field = document.querySelector<HTMLInputElement>("#contact input[name=subject]");
    if (field && (!field.value || field.value === field.dataset.prefill)) {
      field.dataset.prefill = subject;
      field.value = subject;
    }
  }

  return (
    <a className="text-link" href="#contact" onClick={prefill}>
      {label} <ArrowDownRight size={17} />
    </a>
  );
}
