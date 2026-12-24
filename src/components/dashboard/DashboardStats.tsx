import { FileText, CreditCard, FolderOpen, CheckCircle2 } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useAppStore } from '@/store/AppStore'

export default function DashboardStats() {
  const { user } = useAuth()
  const { requests, payments } = useAppStore()

  const myRequests = requests.filter((r) => r.userPhone === user?.phone)
  const myPayments = payments.filter((p) => p.userPhone === user?.phone)
  const myFiles = myRequests.reduce((sum, r) => sum + r.files.length, 0)

  const active = myRequests.filter((r) => r.status !== 'done').length
  const done = myRequests.filter((r) => r.status === 'done').length
  const paid = myPayments.filter((p) => p.status === 'paid').length

  const stats = [
    { icon: FileText, label: 'درخواست‌های فعال', value: active, color: 'text-amber-600 bg-amber-100' },
    { icon: CheckCircle2, label: 'تکمیل‌شده', value: done, color: 'text-emerald-600 bg-emerald-100' },
    { icon: CreditCard, label: 'پرداخت‌های انجام‌شده', value: paid, color: 'text-blue-600 bg-blue-100' },
    { icon: FolderOpen, label: 'مدارک آپلودشده', value: myFiles, color: 'text-violet-600 bg-violet-100' },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
      {stats.map((s) => (
        <div
          key={s.label}
          className="rounded-2xl border border-slate-200 bg-white p-4 transition-shadow hover:shadow-lg sm:p-5"
        >
          <div className="flex items-center justify-between">
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-xl sm:h-11 sm:w-11 ${s.color}`}
            >
              <s.icon className="h-5 w-5 sm:h-6 sm:w-6" />
            </span>
            <span className="text-2xl font-black text-slate-900 sm:text-3xl">
              {s.value}
            </span>
          </div>
          <p className="mt-2 text-xs font-medium text-slate-600 sm:mt-3 sm:text-sm">
            {s.label}
          </p>
        </div>
      ))}
    </div>
  )
}