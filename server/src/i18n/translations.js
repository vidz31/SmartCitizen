/**
 * Backend Translation Mappings for MongoDB Data
 * Supports: English (en), Gujarati (gu)
 */

export const translations = {
  en: {
    // Report Status
    status: {
      open: 'Open',
      in_progress: 'In Progress',
      resolved: 'Resolved',
      closed: 'Closed',
      pending: 'Pending',
      active: 'Active',
      completed: 'Completed',
      cancelled: 'Cancelled',
      approved: 'Approved',
      rejected: 'Rejected',
    },

    // Report Priority
    priority: {
      low: 'Low',
      medium: 'Medium',
      high: 'High',
      critical: 'Critical',
    },

    // Report Categories
    category: {
      pothole: 'Pothole',
      streetlight: 'Street Light',
      garbage: 'Garbage',
      water_leak: 'Water Leak',
      road_damage: 'Road Damage',
      drainage: 'Drainage Issue',
      traffic_signal: 'Traffic Signal',
      public_safety: 'Public Safety',
      noise: 'Noise Complaint',
      pollution: 'Pollution',
      parking: 'Parking Issue',
      other: 'Other',
      environment: 'Environment',
      infrastructure: 'Infrastructure',
      community: 'Community',
      transportation: 'Transportation',
    },

    // Waste Types
    waste_type: {
      dry: 'Dry Waste',
      wet: 'Wet Waste',
      hazardous: 'Hazardous Waste',
      recyclable: 'Recyclable',
      ewaste: 'E-Waste',
      mixed: 'Mixed Waste',
      organic: 'Organic Waste',
    },

    // Days of Week
    days: {
      monday: 'Monday',
      tuesday: 'Tuesday',
      wednesday: 'Wednesday',
      thursday: 'Thursday',
      friday: 'Friday',
      saturday: 'Saturday',
      sunday: 'Sunday',
    },

    // Notification Types
    notification_type: {
      report_update: 'Report Update',
      initiative_update: 'Initiative Update',
      system: 'System Notification',
      alert: 'Alert',
      reminder: 'Reminder',
      community: 'Community Update',
    },

    // Alert Types
    alert_type: {
      emergency: 'Emergency',
      weather: 'Weather Alert',
      traffic: 'Traffic Alert',
      maintenance: 'Maintenance',
      event: 'Event',
      announcement: 'Announcement',
    },

    // Transit
    transit: {
      bus: 'Bus',
      metro: 'Metro',
      train: 'Train',
      on_time: 'On Time',
      delayed: 'Delayed',
      cancelled: 'Cancelled',
      arriving: 'Arriving',
      departed: 'Departed',
    },

    // Common Messages
    messages: {
      report_submitted: 'Your report has been submitted successfully',
      report_resolved: 'Your report has been resolved',
      report_in_progress: 'Work has started on your report',
      initiative_joined: 'You have joined the initiative',
      welcome: 'Welcome to SmartCitizenHub',
    },

    // Districts (Vadodara specific)
    districts: {
      alkapuri: 'Alkapuri',
      sayajigunj: 'Sayajigunj',
      fatehgunj: 'Fatehgunj',
      manjalpur: 'Manjalpur',
      gorwa: 'Gorwa',
      karelibaug: 'Karelibaug',
      akota: 'Akota',
      waghodia: 'Waghodia',
      vasna: 'Vasna',
      harni: 'Harni',
    },
  },

  gu: {
    // Report Status
    status: {
      open: 'ખુલ્લું',
      in_progress: 'પ્રક્રિયામાં',
      resolved: 'ઉકેલાયું',
      closed: 'બંધ',
      pending: 'બાકી',
      active: 'સક્રિય',
      completed: 'પૂર્ણ',
      cancelled: 'રદ',
      approved: 'મંજૂર',
      rejected: 'નામંજૂર',
    },

    // Report Priority
    priority: {
      low: 'નીચી',
      medium: 'મધ્યમ',
      high: 'ઊંચી',
      critical: 'અતિ મહત્વની',
    },

    // Report Categories
    category: {
      pothole: 'ખાડો',
      streetlight: 'સ્ટ્રીટ લાઇટ',
      garbage: 'કચરો',
      water_leak: 'પાણીનો લીકેજ',
      road_damage: 'રોડ નુકસાન',
      drainage: 'ડ્રેનેજ સમસ્યા',
      traffic_signal: 'ટ્રાફિક સિગ્નલ',
      public_safety: 'જાહેર સુરક્ષા',
      noise: 'અવાજની ફરિયાદ',
      pollution: 'પ્રદૂષણ',
      parking: 'પાર્કિંગ સમસ્યા',
      other: 'અન્ય',
      environment: 'પર્યાવરણ',
      infrastructure: 'ઈન્ફ્રાસ્ટ્રક્ચર',
      community: 'સમુદાય',
      transportation: 'પરિવહન',
    },

    // Waste Types
    waste_type: {
      dry: 'સૂકો કચરો',
      wet: 'ભીનો કચરો',
      hazardous: 'જોખમી કચરો',
      recyclable: 'રિસાયકલ કરી શકાય',
      ewaste: 'ઈ-કચરો',
      mixed: 'મિશ્ર કચરો',
      organic: 'ઓર્ગેનિક કચરો',
    },

    // Days of Week
    days: {
      monday: 'સોમવાર',
      tuesday: 'મંગળવાર',
      wednesday: 'બુધવાર',
      thursday: 'ગુરુવાર',
      friday: 'શુક્રવાર',
      saturday: 'શનિવાર',
      sunday: 'રવિવાર',
    },

    // Notification Types
    notification_type: {
      report_update: 'રિપોર્ટ અપડેટ',
      initiative_update: 'પહેલ અપડેટ',
      system: 'સિસ્ટમ સૂચના',
      alert: 'ચેતવણી',
      reminder: 'રીમાઇન્ડર',
      community: 'સમુદાય અપડેટ',
    },

    // Alert Types
    alert_type: {
      emergency: 'ઇમરજન્સી',
      weather: 'હવામાન ચેતવણી',
      traffic: 'ટ્રાફિક ચેતવણી',
      maintenance: 'જાળવણી',
      event: 'ઇવેન્ટ',
      announcement: 'જાહેરાત',
    },

    // Transit
    transit: {
      bus: 'બસ',
      metro: 'મેટ્રો',
      train: 'ટ્રેન',
      on_time: 'સમયસર',
      delayed: 'વિલંબિત',
      cancelled: 'રદ',
      arriving: 'આવી રહ્યું છે',
      departed: 'રવાના',
    },

    // Common Messages
    messages: {
      report_submitted: 'તમારો રિપોર્ટ સફળતાપૂર્વક સબમિટ થયો',
      report_resolved: 'તમારો રિપોર્ટ ઉકેલાઈ ગયો છે',
      report_in_progress: 'તમારા રિપોર્ટ પર કામ શરૂ થયું છે',
      initiative_joined: 'તમે પહેલમાં જોડાયા છો',
      welcome: 'SmartCitizenHub માં આપનું સ્વાગત છે',
    },

    // Districts (Vadodara specific)
    districts: {
      alkapuri: 'અલકાપુરી',
      sayajigunj: 'સયાજીગંજ',
      fatehgunj: 'ફતેહગંજ',
      manjalpur: 'માંજલપુર',
      gorwa: 'ગોરવા',
      karelibaug: 'કારેલીબાગ',
      akota: 'અકોટા',
      waghodia: 'વાઘોડિયા',
      vasna: 'વાસણા',
      harni: 'હરણી',
    },
  },
}

/**
 * Get translation for a specific key and category
 * @param {string} lang - Language code (en, gu)
 * @param {string} category - Category (status, priority, category, etc.)
 * @param {string} key - The key to translate
 * @returns {string} - Translated value or original key
 */
export function getTranslation(lang, category, key) {
  const langData = translations[lang] || translations.en
  const categoryData = langData[category]
  
  if (!categoryData) return key
  
  // Convert key to lowercase and replace spaces with underscores for lookup
  const normalizedKey = key?.toLowerCase().replace(/\s+/g, '_')
  
  return categoryData[normalizedKey] || key
}

/**
 * Get all translations for a language
 * @param {string} lang - Language code
 * @returns {object} - All translations for the language
 */
export function getTranslationsForLanguage(lang) {
  return translations[lang] || translations.en
}

export default translations
