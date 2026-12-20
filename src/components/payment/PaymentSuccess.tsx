import { Link } from 'react-router-dom'
import { CheckCircle2, Home, LayoutDashboard, ReceiptText } from 'lucide-react'
import Container from '@/components/ui/Container'
import { ButtonLink } from '@/components/ui/Button'
import { PATHS } from '@/routes/paths'
import { useAuth } from '@/context/AuthContext'
import { useAppStore } from '@/store/AppStore'

export default function PaymentSuccess() {
  const { user } = useAuth()
  const { payments } = useAppStore()

  const lastPaid = payments
    .filter((p) => p.userPhone === user?.phone && p.status === 'paid')
    .sort((a, b) => b.id.localeCompare(a.id))[0]

  return (
    <section className="py-20">
      <Container>
        <div className="mx-auto max-w-lg rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl shadow-slate-900/5 sm:p-12">
          <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-11 w-11" />
          </span>
          <h1 className="mt-6 text-2xl font-black text-slate-900 sm:text-3xl">
            پرداخت با موفقیت انجام شد
          </h1>
          <p className="mt-3 leading-8 text-slate-600">
            از پرداخت شما سپاسگزاریم. وضعیت درخواست شما در پنل کاربری به‌روز شد.
          </p>

          {lastPaid && (
            <div className="mt-6 rounded-2xl bg-slate-50 p-5 text-sm">
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-500">عنوان</span>
                <span className="font-bold text-slate-900">{lastPaid.title}</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-500">مبلغ</span>
                <span className="font-bold text-slate-900">
                  {lastPaid.amount.toLocaleString('fa-IR')} تومان
                </span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-500">تاریخ</span>
                <span className="font-bold text-slate-900">{lastPaid.date}</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-500">وضعیت</span>
                <span className="rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-bold text-emerald-700">
                  موفق
                </span>
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <ButtonLink to={PATHS.DASHBOARD}>
              <LayoutDashboard className="h-4 w-4" />
              پنل کاربری
            </ButtonLink>
            <ButtonLink to={PATHS.HOME} variant="outline">
              <Home className="h-4 w-4" />
              صفحه اصلی
            </ButtonLink>
          </div>

          <Link
            to={PATHS.ARTICLES}
            className="mt-6 inline-flex items-center gap-1.5 text-sm text-amber-600 hover:text-amber-700"
          >
            <ReceiptText className="h-4 w-4" />
            مطالعه مقالات تخصصی
          </Link>
        </div>
      </Container>
    </section>
  )
}