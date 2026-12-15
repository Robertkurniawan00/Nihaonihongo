import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import { TRANSLATIONS, type AppLang, type TranslationKey } from "./translations";

interface I18nContextValue {
  lang: AppLang;
  setLang: (lang: AppLang) => void;
  t: (key: TranslationKey) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({
  lang,
  onChangeLang,
  children,
}: {
  lang: AppLang;
  onChangeLang: (lang: AppLang) => void;
  children: ReactNode;
}) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<I18nContextValue>(
    () => ({
      lang,
      setLang: onChangeLang,
      t: (key) => TRANSLATIONS[lang][key] ?? TRANSLATIONS.id[key],
    }),
    [lang, onChangeLang]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    return {
      lang: "id",
      setLang: () => {},
      t: (key) => TRANSLATIONS.id[key],
    };
  }
  return ctx;
}
