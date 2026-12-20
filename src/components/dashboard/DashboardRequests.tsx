import { MessagesSquare, FileText, Clock, CheckCircle2, FileSignature } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useAppStore } from '@/store/AppStore'

const statusMap = {
  pending: { label: 'در انتظار بررسی', cls: 'bg-amber-100 text-amber-700', icon: Clock },
  in_progress: { label: 'در حال انجام', cls: 'bg-blue-100 text-blue-700', icon: MessagesSquare },
  done: { label: 'تکمیل شده', cls: 'bg-emerald-100 text-emerald-700', icon: CheckCircle2 },
}

const typeIcon = {
  consultation: MessagesSquare,
  petition: FileText,
  poa: FileSignature,
}

export default function DashboardRequests() {
  const { user } = useAuth()
  const { requests } = useAppStore()
  const myRequests = requests.filter((r) => r.userPhone === user?.phone)

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <h3 className="text-lg font-bold text-slate-900">درخواست‌های من</h3>

      {myRequests.length === 0 ? (
        <p className="mt-4 text-sm text-slate-500">
          هنوز درخواستی ثبت نکرده‌اید.
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-slate-100">
          {myRequests.map((r) => {
            const s = statusMap[r.status]
            const Icon = typeIcon[r.type]
            return (
              <li key={r.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-amber-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{r.title}</div>
                    <div className="text-xs text-slate-500">{r.date}</div>
                  </div>
                </div>
                <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${s.cls}`}>
                  <s.icon className="h-3.5 w-3.5" />
                  {s.label}
                </span>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}