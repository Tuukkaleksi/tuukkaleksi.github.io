"use client";

import { NextIntlClientProvider } from "next-intl";
import type { AbstractIntlMessages } from "next-intl";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { MouseProvider } from "@/components/providers/MouseProvider";
import { defaultTimeZone, type Locale } from "@/i18n/routing";

type AppProvidersProps = {
  children: React.ReactNode;
  locale: Locale;
  messages: AbstractIntlMessages;
};

export function AppProviders({ children, locale, messages }: AppProvidersProps) {
  return (
    <ThemeProvider>
      <MouseProvider>
        <NextIntlClientProvider locale={locale} messages={messages} timeZone={defaultTimeZone}>
          {children}
        </NextIntlClientProvider>
      </MouseProvider>
    </ThemeProvider>
  );
}
