import { useNavigate } from 'react-router-dom'
import { CreditCard, CheckCircle2, XCircle } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useAppStore } from '@/store/AppStore'

export default function DashboardPayments() {
  const { user } = useAuth()
  const { payments } = useAppStore()
  const navigate = useNavigate()

  const myPayments = payments.filter((p) => p.userPhone === user?.phone)

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <h3 className="text-lg font-bold text-slate-900">وضعیت پرداخت‌ها</h3>

      {myPayments.length === 0 ? (
        <p className="mt-4 text-sm text-slate-500">پرداختی ثبت نشده است.</p>
      ) : (
        <ul className="mt-4 divide-y divide-slate-100">
          {myPayments.map((p) => (
            <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                    p.status === 'paid'
                      ? 'bg-emerald-100 text-emerald-600'
                      : 'bg-red-100 text-red-600'
                  }`}
                >
                  <CreditCard className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-slate-900">{p.title}</div>
                  <div className="text-xs text-slate-500">{p.date}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-slate-900">
                  {p.amount.toLocaleString('fa-IR')} تومان
                </span>
                {p.status === 'paid' ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    پرداخت شده
                  </span>
                ) : (
                  <button
                    onClick={() => navigate('/checkout')}
                    className="inline-flex items-center gap-1 rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700 transition-colors hover:bg-red-200"
                  >
                    <XCircle className="h-3.5 w-3.5" />
                    پرداخت کنید
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}