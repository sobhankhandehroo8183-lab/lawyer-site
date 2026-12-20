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
      <nav className="space-y-1">
        {items.map((item) => (
          <button
            key={item.key}
            onClick={() => onChange(item.key)}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
              active === item.key
                ? 'bg-slate-900 text-amber-400'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="mt-4 border-t border-slate-200 pt-4">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
        >
          <LogOut className="h-5 w-5" />
          خروج از حساب
        </button>
      </div>
    </aside>
  )
}