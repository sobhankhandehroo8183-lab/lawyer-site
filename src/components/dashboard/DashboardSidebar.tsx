import {
  LayoutDashboard,
  FileText,
  CreditCard,
  FolderOpen,
  LogOut,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'

export type DashboardTab = 'overview' | 'requests' | 'payments' | 'files'

interface Props {
  active: DashboardTab
  onChange: (t: DashboardTab) => void
}

const items: { key: DashboardTab; label: string; icon: typeof LayoutDashboard }[] = [
  { key: 'overview', label: 'نمای کلی', icon: LayoutDashboard },
  { key: 'requests', label: 'درخواست‌ها', icon: FileText },
  { key: 'payments', label: 'پرداخت‌ها', icon: CreditCard },
  { key: 'files', label: 'مدارک', icon: FolderOpen },
]

export default function DashboardSidebar({ active, onChange }: Props) {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <aside className="rounded-3xl border border-slate-200 bg-white p-4 lg:sticky lg:top-24">
      <nav className="grid grid-cols-2 gap-2 lg:grid-cols-1 lg:gap-1">
        {items.map((item) => (
          <button
            key={item.key}
            onClick={() => onChange(item.key)}
            className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-medium transition-colors sm:gap-3 sm:px-4 sm:py-3 sm:text-sm ${
              active === item.key
                ? 'bg-slate-900 text-amber-400'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <item.icon className="h-4 w-4 sm:h-5 sm:w-5" />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="mt-4 border-t border-slate-200 pt-4">
        <button
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-50 sm:gap-3 sm:px-4 sm:py-3 sm:text-sm"
        >
          <LogOut className="h-4 w-4 sm:h-5 sm:w-5" />
          خروج از حساب
        </button>
      </div>
    </aside>
  )
}