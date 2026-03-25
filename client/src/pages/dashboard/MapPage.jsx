import { useNavigate } from 'react-router-dom'
import { CityMap } from '@/components/map/city-map'
import { useTranslation } from 'react-i18next'

export default function MapPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">{t('map.title')}</h1>
        <p className="text-muted-foreground">
          {t('map.subtitle')}
        </p>
      </div>

      <div className="bg-card rounded-lg border border-border p-6">
        <CityMap />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-card rounded-lg border border-border">
          <h3 className="font-semibold mb-2">{t('map.crowdInsights')}</h3>
          <p className="text-sm text-muted-foreground mb-3">
            {t('map.crowdInsightsDesc')}
          </p>
          <button onClick={()=> navigate('/dashboard/crowd-insights')} className="text-primary text-sm hover:underline">{t('map.viewDetails')}</button>
        </div>

        <div className="p-4 bg-card rounded-lg border border-border">
          <h3 className="font-semibold mb-2">{t('map.trafficUpdates')}</h3>
          <p className="text-sm text-muted-foreground mb-3">
            {t('map.trafficUpdatesDesc')}
          </p>
          <button 
            onClick={() => navigate('/dashboard/traffic')}
            className="text-primary text-sm hover:underline"
          >
            {t('map.viewDetails')}
          </button>
        </div>

        <div className="p-4 bg-card rounded-lg border border-border">
          <h3 className="font-semibold mb-2">{t('map.environmentalData')}</h3>
          <p className="text-sm text-muted-foreground mb-3">
            {t('map.environmentalDataDesc')}
          </p>
          <button 
            onClick={() => navigate('/dashboard/environmental')}
            className="text-primary text-sm hover:underline"
          >
            {t('map.viewDetails')}
          </button>
        </div>
      </div>
    </div>
  )
}
