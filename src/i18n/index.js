import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import en from "../locales/en.json";
import sr from "../locales/sr.json";
import ru from "../locales/ru.json";

export const SUPPORTED_LANGUAGES = ["en", "sr", "ru"];

// <html lang> and the tab title follow the chosen language
function applyLanguage() {
  document.documentElement.lang = i18n.resolvedLanguage;
  document.title = i18n.t("meta.title");
}

i18n.on("languageChanged", applyLanguage);

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      sr: { translation: sr },
      ru: { translation: ru },
    },
    supportedLngs: SUPPORTED_LANGUAGES,
    fallbackLng: "en",
    lowerCaseLng: true,
    interpolation: { escapeValue: false },
    detection: {
      // browser language is not read: ?lang= first, then the remembered choice, else English
      order: ["querystring", "localStorage"],
      lookupQuerystring: "lang",
      lookupLocalStorage: "uzilight-lang",
      caches: ["localStorage"],
    },
  })
  .then(applyLanguage);
