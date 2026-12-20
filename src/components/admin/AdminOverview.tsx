import { Users, FileText, CreditCard, BookOpen, TrendingUp } from 'lucide-react'
import { useAppStore } from '@/store/AppStore'
import { adminUsers } from '@/data/admin'
import { articles } from '@/data/articles'

export default function AdminOverview() {
  const { requests, payments } = useAppStore()

  const stats = [
    { icon: Users, label: 'کاربران', value: adminUsers.length, color: 'bg-blue-100 text-blue-600' },
    { icon: FileText, label: 'درخواست‌ها', value: requests.length, color: 'bg-amber-100 text-amber-600' },
    { icon: CreditCard, label: 'پرداخت‌ها', value: payments.length, color: 'bg-emerald-100 text-emerald-600' },
    { icon: BookOpen, label: 'مقالات', value: articles.length, color: 'bg-violet-100 text-violet-600' },
  ]

  const totalIncome = payments
    .filter((p) => p.status === 'paid')
    .reduce((sum, p) => sum + p.amount, 0)

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${s.color}`}>
                <s.icon className="h-6 w-6" />
              </span>
              <span className="text-3xl font-black text-slate-900">{s.value}</span>
            </div>
            <p className="mt-3 text-sm font-medium text-slate-600">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
            <TrendingUp className="h-6 w-6" />
          </span>
          <div>
            <div className="text-sm text-slate-500">درآمد کل (پرداخت‌های انجام‌شده)</div>
            <div className="text-2xl font-black text-slate-900">
              {totalIncome.toLocaleString('fa-IR')} تومان
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}