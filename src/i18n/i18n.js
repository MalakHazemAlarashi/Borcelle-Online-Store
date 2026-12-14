import i18n from "i18next"
import { initReactI18next } from "react-i18next"
import LanguageDetector from "i18next-browser-languagedetector"

import enTranslations from "./locales/en.json"
import arTranslations from "./locales/ar.json"

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources: {
            en: { translation: enTranslations },
            ar: { translation: arTranslations },
        },
        supportedLngs: ["en", "ar"],
        fallbackLng: "en",
        interpolation: {
            escapeValue: false,
        },
    })

// writes the direction (Arabic = right to left) and the language on the <html> tag
const setPageDirection = (lng) => {
    document.documentElement.dir = i18n.dir(lng)
    document.documentElement.lang = lng
}

// every time the language changes, the page direction changes too
i18n.on("languageChanged", setPageDirection)

// the first language was chosen before the line above, so we set the direction one time now
setPageDirection(i18n.resolvedLanguage || i18n.language)

export default i18n