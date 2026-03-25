import { Button } from '@/components/ui/button'
import { ReportsList } from '@/components/reports/reports-list'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function ReportsPage() {
  const { t } = useTranslation()
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">{t('reports.title')}</h1>
          <p className="text-muted-foreground">
            {t('reports.subtitle')}
          </p>
        </div>
        <Link to="/dashboard/reports/new">
          <Button>{t('reports.newReport')}</Button>
        </Link>
      </div>

      <ReportsList />
    </div>
  )
}
