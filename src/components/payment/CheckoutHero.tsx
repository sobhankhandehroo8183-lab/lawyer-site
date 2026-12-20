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
        <div className="py-16 text-center lg:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-sm font-medium text-amber-400">
            <CreditCard className="h-4 w-4" />
            پرداخت امن
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-3xl font-black leading-tight sm:text-4xl">
            تکمیل
            <span className="bg-gradient-to-l from-amber-400 to-amber-600 bg-clip-text text-transparent">
              {' '}
              پرداخت
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">
            اطلاعات پرداخت خود را وارد کنید و سفارش خود را نهایی نمایید.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-slate-300">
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