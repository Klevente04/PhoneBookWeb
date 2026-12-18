import { createI18n } from 'vue-i18n'
import hu from './locales/hu.json'
import en from './locales/en.json'

const savedLocale = localStorage.getItem('lang') || 'hu'

const i18n = createI18n({
  legacy: false,
  locale: savedLocale,
  fallbackLocale: 'en',
  messages: { hu, en }
})

export default i18n