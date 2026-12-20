import { ArrowLeft } from 'lucide-react'
import Container from '@/components/ui/Container'
import { ButtonLink } from '@/components/ui/Button'
import { PATHS } from '@/routes/paths'

export default function CTA() {
  return (
    <section className="py-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-8 py-16 text-center text-white sm:px-16">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-amber-500/25 blur-3xl" />
          </div>
          <div className="relative">
            <h2 className="text-3xl font-black sm:text-4xl">
              آماده‌اید مسیر حقوقی خود را مطمئن شروع کنید؟
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-300">
              همین حالا درخواست مشاوره ثبت کنید یا مدارک خود را برای تنظیم لایحه
              تخصصی ارسال نمایید.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink to={PATHS.CONSULTATION} size="lg">
                درخواست مشاوره
                <ArrowLeft className="h-5 w-5" />
              </ButtonLink>
              <ButtonLink
                to={PATHS.PETITION}
                variant="outline"
                size="lg"
                className="border-slate-600 bg-transparent text-white hover:border-amber-500 hover:text-amber-400"
              >
                تنظیم دادخواست
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}