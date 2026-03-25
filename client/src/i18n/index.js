import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import gu from './locales/gu.json'

const STORAGE_KEY = 'sch_language'

const getInitialLanguage = () => {
  if (typeof window === 'undefined') return 'en'
  return window.localStorage.getItem(STORAGE_KEY) || 'en'
}

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    gu: { translation: gu },
  },
  lng: getInitialLanguage(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

export const supportedLanguages = [
  { code: 'en', label: 'English' },
  { code: 'gu', label: 'ગુજરાતી' },
]

export const setAppLanguage = (language) => {
  i18n.changeLanguage(language)
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, language)
  }
}

export const getAppLanguage = () => i18n.language || getInitialLanguage()

export default i18n
