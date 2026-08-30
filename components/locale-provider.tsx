"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

type Locale = "zh-HK" | "en-HK";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (zh: string, en: string) => string;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("zh-HK");

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dataset.locale = locale;
  }, [locale]);

  const t = useCallback((zh: string, en: string) => (locale === "zh-HK" ? zh : en), [locale]);
  const value = useMemo(() => ({ locale, setLocale, t }), [locale, t]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used within LocaleProvider");
  return context;
}

export function LanguageToggle({ inverse = false }: { inverse?: boolean }) {
  const { locale, setLocale, t } = useLocale();
  const base = inverse
    ? "border-white/15 bg-white/8 text-white"
    : "border-border bg-white text-foreground";
  const active = inverse
    ? "bg-[#f1d4b5] text-[#17324d]"
    : "bg-[#17324d] text-white";

  return (
    <div
      role="group"
      aria-label={t("介面語言", "Interface language")}
      className={`inline-flex rounded-lg border p-0.5 ${base}`}
    >
      <button
        type="button"
        aria-pressed={locale === "zh-HK"}
        onClick={() => setLocale("zh-HK")}
        className={`min-h-11 min-w-11 rounded-md px-2.5 text-[10px] font-bold transition-colors ${locale === "zh-HK" ? active : "hover:bg-black/5"}`}
      >
        繁中
      </button>
      <button
        type="button"
        aria-pressed={locale === "en-HK"}
        onClick={() => setLocale("en-HK")}
        className={`min-h-11 min-w-11 rounded-md px-2.5 text-[10px] font-bold transition-colors ${locale === "en-HK" ? active : "hover:bg-black/5"}`}
      >
        EN
      </button>
    </div>
  );
}
