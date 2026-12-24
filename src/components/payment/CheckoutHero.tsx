import { CreditCard, ShieldCheck, Lock } from 'lucide-react'
import Container from '@/components/ui/Container'

export default function CheckoutHero() {
  return (
    <section className="relative overflow-hidden bg-slate-900 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-0 h-80 w-80 rounded-full bg-amber-500/20 blur-3xl" />
        <div className="absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-emerald-500/20 blur-3xl" />
      </div>

      <Container className="relative">
        <div className="py-12 text-center sm:py-16 lg:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-400 sm:px-4 sm:text-sm">
            <CreditCard className="h-4 w-4" />
            پرداخت امن
          </span>
          <h1 className="mx-auto mt-4 max-w-3xl text-2xl font-black leading-tight sm:mt-6 sm:text-3xl lg:text-4xl">
            تکمیل
            <span className="bg-gradient-to-l from-amber-400 to-amber-600 bg-clip-text text-transparent">
              {' '}
              پرداخت
            </span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:mt-4 sm:text-base">
            اطلاعات پرداخت خود را وارد کنید و سفارش خود را نهایی نمایید.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs text-slate-300 sm:mt-8 sm:gap-6 sm:text-sm">
            <div className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-emerald-400" />
              <span>رمزنگاری کامل</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span>پرداخت مطمئن</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}