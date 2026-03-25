import { useState, useEffect } from 'react'
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Menu, X, BarChart3, FileText, Users, AlertCircle, LogOut, Home, Trash2 } from 'lucide-react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { clearAuthSession, isAdmin, isAuthenticated, getAuthUser } from '@/lib/auth'
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher'
import { useTranslation } from 'react-i18next'

const adminLinks = [
  { href: '/admin', labelKey: 'admin.nav.dashboard', icon: BarChart3, exact: true },
  { href: '/admin/reports', labelKey: 'admin.nav.reports', icon: FileText },
  { href: '/admin/users', labelKey: 'admin.nav.users', icon: Users },
  { href: '/admin/waste', labelKey: 'admin.nav.waste', icon: Trash2 },
  { href: '/admin/moderation', labelKey: 'admin.nav.moderation', icon: AlertCircle },
]

export default function AdminLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const user = getAuthUser()
  const { t } = useTranslation()

  useEffect(() => {
    // Check if user is authenticated and has admin access
    if (!isAuthenticated()) {
      navigate('/login')
    } else if (!isAdmin()) {
      // Redirect regular users to dashboard
      navigate('/dashboard')
    }
  }, [navigate])

  const handleLogout = () => {
    clearAuthSession()
    navigate('/')
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 md:hidden z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-card border-r border-border z-40 transform transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 md:static flex flex-col`}
      >
        <div className="py-3 px-7 border-b border-border">
          <img
            src="/logo_smartcitizen.png"
            alt="SmartCitizen"
            className="h-16 w-auto"
          />
          <p className="text-xs text-muted-foreground mt-1">{t('admin.panelTitle')}</p>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {adminLinks.map((link) => {
            const Icon = link.icon
            const isActive = link.exact 
              ? location.pathname === link.href
              : location.pathname.startsWith(link.href)
            
            return (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-primary/10 text-primary font-medium'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                <Icon size={20} />
                <span>{t(link.labelKey)}</span>
              </Link>
            )
          })}
          
          <div className="h-px bg-border my-2"></div>
          
          <Link
            to="/dashboard"
            className="flex items-center gap-3 px-4 py-3 rounded-lg bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800 transition-all"
          >
            <Home size={20} />
            <span>{t('admin.citizenView')}</span>
          </Link>
        </nav>

        <div className="p-4 border-t border-border">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="ghost" className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20">
                <LogOut className="mr-2 h-4 w-4" />
                {t('nav.logout')}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>{t('auth.signOut')}</AlertDialogTitle>
                <AlertDialogDescription>
                  {t('admin.signOutConfirm')}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>{t('common.cancel')}</AlertDialogCancel>
                <AlertDialogAction onClick={handleLogout} className="bg-red-600 hover:bg-red-700 text-white">
                  {t('auth.confirmLogout')}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="h-16 border-b border-border bg-card flex items-center justify-between px-6">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden p-2 hover:bg-muted rounded-lg"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <LanguageSwitcher className="hidden md:flex" />

          <Link to="/dashboard/profile" className="flex items-center gap-4 ml-auto hover:bg-blue-200/50 p-2 rounded-lg transition-colors">
            <div className="text-right hidden md:block">
              <p className="text-sm font-medium">{user?.full_name || t('user.adminFallbackName')}</p>
              <p className="text-xs text-muted-foreground capitalize">{user?.user_type || t('user.adminFallbackRole')}</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
              {user?.full_name ? user.full_name.charAt(0).toUpperCase() : 'A'}
            </div>
          </Link>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
