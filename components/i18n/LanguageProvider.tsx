"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useTransition,
} from "react";
import { useRouter } from "next/navigation";

import {
  isLocale,
  localeCookie,
  type Locale,
} from "@/lib/i18n/config";
import {
  formatMessage,
  type MessageKey,
} from "@/lib/i18n/messages";

type Translate = (
  key: MessageKey,
  values?: Record<string, string | number>
) => string;

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Translate;
  isPending: boolean;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [locale, setCurrentLocale] = useState(initialLocale);
  const [isPending, startTransition] = useTransition();

  const setLocale = useCallback(
    (nextLocale: Locale) => {
      if (!isLocale(nextLocale) || nextLocale === locale) return;
      document.cookie = `${localeCookie}=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
      document.documentElement.lang = nextLocale;
      setCurrentLocale(nextLocale);
      startTransition(() => router.refresh());
    },
    [locale, router]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      isPending,
      t: (key, values) => formatMessage(locale, key, values),
    }),
    [isPending, locale, setLocale]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return context;
}
