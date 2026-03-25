/**
 * Internationalization Middleware
 * Reads Accept-Language header and attaches translation utilities to request
 */

import { getTranslation, getTranslationsForLanguage } from '../i18n/translations.js'
import { translateService } from '../services/translationService.js'

const SUPPORTED_LANGUAGES = ['en', 'gu']
const DEFAULT_LANGUAGE = 'en'

/**
 * Parse Accept-Language header to get preferred language
 * @param {string} acceptLanguage - Accept-Language header value
 * @returns {string} - Preferred language code
 */
function parseAcceptLanguage(acceptLanguage) {
  if (!acceptLanguage) return DEFAULT_LANGUAGE

  // Parse languages with quality values (e.g., "en-US,en;q=0.9,gu;q=0.8")
  const languages = acceptLanguage
    .split(',')
    .map((lang) => {
      const parts = lang.trim().split(';')
      const code = parts[0].split('-')[0].toLowerCase() // Get base language code
      const quality = parts[1] ? parseFloat(parts[1].split('=')[1]) : 1
      return { code, quality }
    })
    .sort((a, b) => b.quality - a.quality)

  // Find first supported language
  for (const lang of languages) {
    if (SUPPORTED_LANGUAGES.includes(lang.code)) {
      return lang.code
    }
  }

  return DEFAULT_LANGUAGE
}

/**
 * i18n Middleware
 * Attaches language and translation utilities to the request object
 */
export function i18nMiddleware(req, res, next) {
  // Get language from Accept-Language header
  const acceptLanguage = req.headers['accept-language']
  const lang = parseAcceptLanguage(acceptLanguage)

  // Attach to request object
  req.lang = lang
  req.translations = getTranslationsForLanguage(lang)

  /**
   * Translate a value for a specific category
   * @param {string} category - Category (status, priority, category, etc.)
   * @param {string} key - The key to translate
   * @returns {string} - Translated value
   */
  req.t = (category, key) => getTranslation(lang, category, key)

  next()
}

/**
 * Response translation helper middleware
 * Adds a translateData method to response for translating MongoDB documents
 */
export function responseTranslationMiddleware(req, res, next) {
  const originalJson = res.json.bind(res)

  /**
   * Translate and send JSON response
   * @param {object|array} data - Data to translate and send
   * @param {object} options - Translation options
   */
  res.jsonTranslated = (data, options = {}) => {
    const translatedData = translateService.translateData(data, req.lang, options)
    return originalJson(translatedData)
  }

  next()
}

export default i18nMiddleware
