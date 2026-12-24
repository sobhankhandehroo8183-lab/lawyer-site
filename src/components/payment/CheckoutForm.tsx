import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  CreditCard,
  Wallet,
  Building2,
  Tag,
  Loader2,
  ArrowLeft,
  Check,
  ShieldCheck,
} from 'lucide-react'
import Container from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { site } from '@/data/site'
import { useAppStore } from '@/store/AppStore'
import { useAuth } from '@/context/AuthContext'

type Method = 'gateway' | 'wallet' | 'transfer'

const COUPONS: Record<string, number> = {
  LAWYER10: 0.1,
  WELCOME: 0.15,
  VIP20: 0.2,
}

const methods: { key: Method; label: string; desc: string; icon: typeof CreditCard }[] = [
  { key: 'gateway', label: 'درگاه پرداخت آنلاین', desc: 'پرداخت با کارت بانکی', icon: CreditCard },
  { key: 'wallet', label: 'کیف پول', desc: 'پرداخت از موجودی کیف پول', icon: Wallet },
  { key: 'transfer', label: 'کارت به کارت', desc: 'واریز به حساب دفتر', icon: Building2 },
]

export default function CheckoutForm() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { payments, markPaymentPaid } = useAppStore()
  const [method, setMethod] = useState<Method>('gateway')
  const [coupon, setCoupon] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null)
  const [couponError, setCouponError] = useState('')
  const [processing, setProcessing] = useState(false)

  const unpaid = useMemo(
    () =>
      payments.filter(
        (p) => p.userPhone === user?.phone && p.status === 'unpaid',
      ),
    [payments, user],
  )

  const activePayment = unpaid[0]
  const basePrice = activePayment?.amount ?? site.pricing.laihe

  const discount = useMemo(() => {
    if (!appliedCoupon) return 0
    const rate = COUPONS[appliedCoupon]
    return rate ? Math.round(basePrice * rate) : 0
  }, [appliedCoupon, basePrice])

  const total = basePrice - discount

  const applyCoupon = () => {
    setCouponError('')
    const code = coupon.trim().toUpperCase()
    if (!code) return
    if (COUPONS[code]) {
      setAppliedCoupon(code)
    } else {
      setAppliedCoupon(null)
      setCouponError('کد تخفیف نامعتبر است')
    }
  }

  const handlePay = async () => {
    setProcessing(true)
    await new Promise((r) => setTimeout(r, 1500))
    if (activePayment) {
      markPaymentPaid(activePayment.id)
    }
    navigate('/checkout/success')
  }

  return (
    <section className="py-8 sm:py-12">
      <Container>
        <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">
          <div className="space-y-4 sm:space-y-6 lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:rounded-3xl sm:p-6 lg:p-8">
              <h2 className="text-base font-bold text-slate-900 sm:text-lg">روش پرداخت</h2>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                روش پرداخت مورد نظر خود را انتخاب کنید.
              </p>

              <div className="mt-4 space-y-2 sm:mt-6 sm:space-y-3">
                {methods.map((m) => {
                  const active = method === m.key
                  return (
                    <button
                      key={m.key}
                      onClick={() => setMethod(m.key)}
                      className={`flex w-full items-center gap-3 rounded-2xl border-2 p-3 text-right transition-all sm:gap-4 sm:p-4 ${
                        active
                          ? 'border-amber-500 bg-amber-50/60 shadow-sm'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:h-12 sm:w-12 ${
                          active
                            ? 'bg-amber-500 text-slate-900'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        <m.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                      </span>
                      <span className="flex-1">
                        <span className="block text-sm font-bold text-slate-900 sm:text-base">
                          {m.label}
                        </span>
                        <span className="block text-xs text-slate-500">{m.desc}</span>
                      </span>
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 sm:h-6 sm:w-6 ${
                          active
                            ? 'border-amber-500 bg-amber-500 text-white'
                            : 'border-slate-300'
                        }`}
                      >
                        {active && <Check className="h-3 w-3 sm:h-4 sm:w-4" />}
                      </span>
                    </button>
                  )
                })}
              </div>

              {method === 'gateway' && (
                <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600 sm:mt-6 sm:p-5 sm:text-sm">
                  پس از کلیک روی «پرداخت»، به درگاه امن بانکی منتقل می‌شوید.
                </div>
              )}

              {method === 'wallet' && (
                <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600 sm:mt-6 sm:p-5 sm:text-sm">
                  موجودی کیف پول شما: <span className="font-bold text-slate-900">۰ تومان</span>
                  <div className="mt-1 text-xs text-amber-600">
                    موجودی کافی نیست؛ لطفاً روش دیگری انتخاب کنید.
                  </div>
                </div>
              )}

              {method === 'transfer' && (
                <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600 sm:mt-6 sm:p-5 sm:text-sm">
                  <div className="font-semibold text-slate-900">اطلاعات حساب دفتر:</div>
                  <div className="mt-2 space-y-1">
                    <div>بانک: بانک ملی</div>
                    <div>شماره کارت: <span dir="ltr">۶۰۳۷-۹۹۷۷-۱۲۳۴-۵۶۷۸</span></div>
                    <div>به نام: {site.lawyer.fullName}</div>
                  </div>
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:rounded-3xl sm:p-6 lg:p-8">
              <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                اطلاعات پرداخت‌کننده
              </h2>
              <div className="mt-4 grid gap-4 sm:mt-6 sm:grid-cols-2 sm:gap-5">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:text-sm">
                    نام و نام خانوادگی
                  </label>
                  <input
                    defaultValue={user?.fullName ?? ''}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-400/40 sm:px-4 sm:py-3 sm:text-base"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:text-sm">
                    شماره موبایل
                  </label>
                  <input
                    dir="ltr"
                    defaultValue={user?.phone ?? ''}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-400/40 sm:px-4 sm:py-3 sm:text-base"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="space-y-3 sm:space-y-4 lg:sticky lg:top-24">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:rounded-3xl sm:p-6">
                <h3 className="text-base font-bold text-slate-900 sm:text-lg">خلاصه سفارش</h3>

                {activePayment ? (
                  <div className="mt-3 space-y-2 text-xs sm:mt-4 sm:space-y-3 sm:text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-600">{activePayment.title}</span>
                      <span className="shrink-0 font-semibold text-slate-900">
                        {activePayment.amount.toLocaleString('fa-IR')} تومان
                      </span>
                    </div>
                    {appliedCoupon && (
                      <div className="flex items-center justify-between gap-2 text-emerald-600">
                        <span>تخفیف ({appliedCoupon})</span>
                        <span className="shrink-0 font-semibold">
                          − {discount.toLocaleString('fa-IR')} تومان
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="mt-4 text-xs text-slate-500 sm:text-sm">
                    پرداخت معوقی وجود ندارد. پس از ثبت درخواست، اینجا نمایش داده می‌شود.
                  </p>
                )}

                {activePayment && (
                  <div className="mt-3 border-t border-slate-200 pt-3 sm:mt-4 sm:pt-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-slate-900 sm:text-base">
                        مبلغ قابل پرداخت
                      </span>
                      <span className="text-lg font-black text-amber-600 sm:text-xl">
                        {total.toLocaleString('fa-IR')} تومان
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:rounded-3xl sm:p-6">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900 sm:text-sm">
                  <Tag className="h-4 w-4 text-amber-500" />
                  کد تخفیف
                </div>
                <div className="mt-3 flex gap-2">
                  <input
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder="کد تخفیف"
                    className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-400/40 sm:px-4 sm:py-2.5 sm:text-sm"
                  />
                  <Button variant="outline" size="sm" onClick={applyCoupon} type="button">
                    اعمال
                  </Button>
                </div>
                {couponError && (
                  <p className="mt-2 text-xs text-red-600">{couponError}</p>
                )}
                {appliedCoupon && (
                  <p className="mt-2 text-xs font-semibold text-emerald-600">
                    کد تخفیف اعمال شد.
                  </p>
                )}
                <div className="mt-3 hidden text-xs text-slate-500 sm:block">
                  کدهای آزمایشی: <span dir="ltr">LAWYER10</span>،{' '}
                  <span dir="ltr">WELCOME</span>، <span dir="ltr">VIP20</span>
                </div>
              </div>

              <Button
                size="lg"
                className="w-full"
                onClick={handlePay}
                disabled={processing || !activePayment}
              >
                {processing ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    در حال انتقال...
                  </>
                ) : (
                  <>
                    <ShieldCheck className="h-5 w-5" />
                    پرداخت {total.toLocaleString('fa-IR')} تومان
                  </>
                )}
              </Button>

              <button
                onClick={() => navigate(-1)}
                className="inline-flex w-full items-center justify-center gap-1.5 text-xs text-slate-500 hover:text-slate-700 sm:text-sm"
              >
                <ArrowLeft className="h-4 w-4" />
                بازگشت
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}