import { useState } from 'react'
import {
  LayoutDashboard,
  FileText,
  Users,
  CreditCard,
  BookOpen,
  Settings,
  Scale,
} from 'lucide-react'

type Tab = 'overview' | 'requests' | 'users' | 'payments' | 'articles' | 'settings'

interface Props {
  active: Tab
  onChange: (t: Tab) => void
}

const items: { key: Tab; label: string; icon: typeof LayoutDashboard }[] = [
  { key: 'overview', label: 'نمای کلی', icon: LayoutDashboard },
  { key: 'requests', label: 'درخواست‌ها', icon: FileText },
  { key: 'users', label: 'کاربران', icon: Users },
  { key: 'payments', label: 'پرداخت‌ها', icon: CreditCard },
  { key: 'articles', label: 'مقالات', icon: BookOpen },
  { key: 'settings', label: 'تنظیمات سئو', icon: Settings },
]

export default function AdminLayout({ active, onChange }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <aside className="rounded-3xl border border-slate-200 bg-white p-4 lg:sticky lg:top-24">
      <div className="mb-4 flex items-center gap-3 border-b border-slate-200 pb-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-amber-400">
          <Scale className="h-6 w-6" />
        </span>
        <div>
          <div className="text-sm font-bold text-slate-900">پنل مدیریت</div>
          <div className="text-xs text-slate-500">مدیریت سایت</div>
        </div>
      </div>

      <button
        className="mb-3 w-full rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 lg:hidden"
        onClick={() => setMobileOpen((v) => !v)}
      >
        {mobileOpen ? 'بستن منو' : 'منوی مدیریت'}
      </button>

      <nav className={`space-y-1 ${mobileOpen ? 'block' : 'hidden lg:block'}`}>
        {items.map((item) => (
          <button
            key={item.key}
            onClick={() => {
              onChange(item.key)
              setMobileOpen(false)
            }}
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
    </aside>
  )
}