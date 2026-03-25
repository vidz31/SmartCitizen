/**
 * Translation Service
 * Handles translation of MongoDB documents and API responses
 */

import { getTranslation, translations } from '../i18n/translations.js'

/**
 * Field mappings to determine which fields should be translated
 * and which translation category they belong to
 */
const TRANSLATABLE_FIELDS = {
  status: 'status',
  priority: 'priority',
  category: 'category',
  waste_type: 'waste_type',
  collection_day: 'days',
  type: 'notification_type',
  alert_type: 'alert_type',
  district: 'districts',
}

/**
 * Message field patterns that should be translated
 */
const MESSAGE_FIELDS = ['message', 'notification_message']

class TranslationService {
  constructor() {
    this.supportedLanguages = ['en', 'gu']
    this.defaultLanguage = 'en'
  }

  /**
   * Check if a language is supported
   * @param {string} lang - Language code
   * @returns {boolean}
   */
  isSupported(lang) {
    return this.supportedLanguages.includes(lang)
  }

  /**
   * Translate a single field value
   * @param {string} value - Field value to translate
   * @param {string} category - Translation category
   * @param {string} lang - Target language
   * @returns {string} - Translated value
   */
  translateField(value, category, lang) {
    if (!value || !category || !lang) return value
    return getTranslation(lang, category, value)
  }

  /**
   * Translate a MongoDB document
   * @param {object} doc - Document to translate
   * @param {string} lang - Target language
   * @param {object} options - Additional options
   * @returns {object} - Translated document
   */
  translateDocument(doc, lang, options = {}) {
    if (!doc || lang === 'en') return doc

    // Handle Mongoose documents
    const plainDoc = doc.toObject ? doc.toObject() : { ...doc }

    // Translate mapped fields
    for (const [field, category] of Object.entries(TRANSLATABLE_FIELDS)) {
      if (plainDoc[field]) {
        plainDoc[`${field}_original`] = plainDoc[field] // Keep original
        plainDoc[field] = this.translateField(plainDoc[field], category, lang)
      }
    }

    // Translate common messages if they match known patterns
    for (const messageField of MESSAGE_FIELDS) {
      if (plainDoc[messageField]) {
        const translatedMessage = this.translateMessage(plainDoc[messageField], lang)
        if (translatedMessage !== plainDoc[messageField]) {
          plainDoc[`${messageField}_original`] = plainDoc[messageField]
          plainDoc[messageField] = translatedMessage
        }
      }
    }

    // Recursively translate nested objects
    if (options.deep) {
      for (const key of Object.keys(plainDoc)) {
        if (typeof plainDoc[key] === 'object' && plainDoc[key] !== null && !Array.isArray(plainDoc[key])) {
          plainDoc[key] = this.translateDocument(plainDoc[key], lang, options)
        }
      }
    }

    return plainDoc
  }

  /**
   * Translate an array of documents
   * @param {array} docs - Array of documents
   * @param {string} lang - Target language
   * @param {object} options - Additional options
   * @returns {array} - Translated documents
   */
  translateDocuments(docs, lang, options = {}) {
    if (!docs || !Array.isArray(docs)) return docs
    return docs.map((doc) => this.translateDocument(doc, lang, options))
  }

  /**
   * Translate data (auto-detect if single doc or array)
   * @param {object|array} data - Data to translate
   * @param {string} lang - Target language
   * @param {object} options - Additional options
   * @returns {object|array} - Translated data
   */
  translateData(data, lang, options = {}) {
    if (!data || !lang || lang === 'en') return data

    if (Array.isArray(data)) {
      return this.translateDocuments(data, lang, options)
    }

    return this.translateDocument(data, lang, options)
  }

  /**
   * Translate a message if it matches known patterns
   * @param {string} message - Message to translate
   * @param {string} lang - Target language
   * @returns {string} - Translated message or original
   */
  translateMessage(message, lang) {
    if (!message || !lang || lang === 'en') return message

    const langData = translations[lang]
    if (!langData || !langData.messages) return message

    // Try to find matching message by converting to key format
    const messageKey = message.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '')
    
    // Check for exact match in messages
    for (const [key, translation] of Object.entries(langData.messages)) {
      if (messageKey.includes(key.replace(/_/g, ''))) {
        return translation
      }
    }

    return message
  }

  /**
   * Create a translation wrapper for API responses
   * @param {string} lang - Target language
   * @returns {function} - Translation function
   */
  createTranslator(lang) {
    return (data, options = {}) => this.translateData(data, lang, options)
  }

  /**
   * Translate dashboard summary data
   * @param {object} summary - Dashboard summary object
   * @param {string} lang - Target language
   * @returns {object} - Translated summary
   */
  translateDashboardSummary(summary, lang) {
    if (!summary || lang === 'en') return summary

    const translated = { ...summary }

    // Translate recent reports if present
    if (translated.recentReports) {
      translated.recentReports = this.translateDocuments(translated.recentReports, lang)
    }

    // Translate alerts if present
    if (translated.alerts) {
      translated.alerts = this.translateDocuments(translated.alerts, lang)
    }

    // Translate notifications if present
    if (translated.notifications) {
      translated.notifications = this.translateDocuments(translated.notifications, lang)
    }

    // Translate initiatives if present
    if (translated.initiatives) {
      translated.initiatives = this.translateDocuments(translated.initiatives, lang)
    }

    return translated
  }

  /**
   * Get field labels in target language
   * @param {string} lang - Target language
   * @returns {object} - Field labels
   */
  getFieldLabels(lang) {
    const labels = {
      en: {
        status: 'Status',
        priority: 'Priority',
        category: 'Category',
        description: 'Description',
        title: 'Title',
        location: 'Location',
        created_at: 'Created At',
        updated_at: 'Updated At',
      },
      gu: {
        status: 'સ્થિતિ',
        priority: 'પ્રાથમિકતા',
        category: 'શ્રેણી',
        description: 'વર્ણન',
        title: 'શીર્ષક',
        location: 'સ્થાન',
        created_at: 'બનાવ્યાની તારીખ',
        updated_at: 'અપડેટ તારીખ',
      },
    }

    return labels[lang] || labels.en
  }
}

// Export singleton instance
export const translateService = new TranslationService()

// Export class for custom instances
export default TranslationService
