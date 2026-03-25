import { useTranslation } from 'react-i18next'
import { getAppLanguage, setAppLanguage, supportedLanguages } from '@/i18n'

export function LanguageSwitcher({ className = '' }) {
  const { t } = useTranslation()
  const currentLanguage = getAppLanguage()

  return (
    <label className={`flex items-center gap-2 text-sm ${className}`}>
      <span className="text-muted-foreground">{t('languageLabel')}</span>
      <select
        className="h-9 rounded-md border border-input bg-background px-2 py-1 text-sm"
        value={currentLanguage}
        onChange={(e) => setAppLanguage(e.target.value)}
        aria-label={t('language')}
      >
        {supportedLanguages.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.label}
          </option>
        ))}
      </select>
    </label>
  )
}
