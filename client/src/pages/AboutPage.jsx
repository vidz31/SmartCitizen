import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CheckCircle2, Users, Target, Zap, Github, Twitter, Linkedin } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function AboutPage() {
  const { t } = useTranslation()
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[bottom_1px_center] light:bg-grid-slate-400/[0.05]" />
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <Badge variant="outline" className="px-4 py-1.5 text-sm uppercase tracking-wider border-primary text-primary bg-primary/5">
            {t('about.mission.badge')}
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent">
            {t('about.mission.titleLine1')}<br /> {t('about.mission.titleLine2')}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('about.mission.subtitle')}
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y bg-muted/30">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <h3 className="text-4xl font-bold text-primary">50k+</h3>
            <p className="text-muted-foreground font-medium">{t('about.stats.activeCitizens')}</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-4xl font-bold text-primary">12k+</h3>
            <p className="text-muted-foreground font-medium">{t('about.stats.issuesResolved')}</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-4xl font-bold text-primary">89%</h3>
            <p className="text-muted-foreground font-medium">{t('about.stats.responseRate')}</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-4xl font-bold text-primary">5</h3>
            <p className="text-muted-foreground font-medium">{t('about.stats.partnerCities')}</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">{t('about.howItWorks.title')}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t('about.howItWorks.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { icon: Target, key: 'report' },
            { icon: Users, key: 'verify' },
            { icon: Zap, key: 'resolve' },
            { icon: CheckCircle2, key: 'update' },
          ].map((step, i) => (
            <Card key={i} className="p-6 text-center space-y-4 hover:shadow-lg transition-shadow border-none bg-muted/50">
              <div className="mx-auto w-16 h-16 bg-background rounded-full flex items-center justify-center shadow-sm">
                <step.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">{t(`about.howItWorks.steps.${step.key}.title`)}</h3>
              <p className="text-muted-foreground text-sm">{t(`about.howItWorks.steps.${step.key}.desc`)}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl font-bold">{t('about.team.title')}</h2>
            <p className="text-muted-foreground">{t('about.team.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: 'Sarah Johnson', roleKey: 'ceo', bg: 'bg-blue-100' },
              { name: 'David Chen', roleKey: 'cto', bg: 'bg-green-100' },
              { name: 'Maria Rodriguez', roleKey: 'community', bg: 'bg-orange-100' },
            ].map((member, i) => (
              <Card key={i} className="overflow-hidden border-none shadow-md group">
                <div className={`h-48 ${member.bg} relative`}>
                  <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
                    <div className="w-24 h-24 rounded-full bg-white p-1 shadow-lg">
                      <div className="w-full h-full rounded-full bg-slate-200" />
                    </div>
                  </div>
                </div>
                <div className="pt-16 pb-8 px-6 text-center space-y-2">
                  <h3 className="text-xl font-bold">{member.name}</h3>
                  <p className="text-sm text-primary font-medium">{t(`about.team.roles.${member.roleKey}`)}</p>
                  <p className="text-sm text-muted-foreground">
                    {t('about.team.blurb')}
                  </p>
                  <div className="flex justify-center gap-4 pt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button size="icon" variant="ghost" className="h-8 w-8"><Twitter className="w-4 h-4" /></Button>
                    <Button size="icon" variant="ghost" className="h-8 w-8"><Linkedin className="w-4 h-4" /></Button>
                    <Button size="icon" variant="ghost" className="h-8 w-8"><Github className="w-4 h-4" /></Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-12 border-t">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-8">
            {t('about.techStack')}
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all">
            {['React', 'JavaScript', 'Tailwind CSS', 'MongoDB', 'Express.js', 'Leaflet'].map((tech) => (
              <span key={tech} className="text-xl font-bold">{tech}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
