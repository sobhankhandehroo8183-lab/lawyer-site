import { MessagesSquare, Clock, ShieldCheck } from 'lucide-react'
import Container from '@/components/ui/Container'

export default function ConsultationHero() {
  return (
    <section className="relative overflow-hidden bg-slate-900 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-0 h-80 w-80 rounded-full bg-amber-500/20 blur-3xl" />
        <div className="absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
      </div>

      <Container className="relative">
        <div className="py-20 text-center lg:py-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-sm font-medium text-amber-400">
            <MessagesSquare className="h-4 w-4" />
            مشاوره حضوری
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-black leading-tight sm:text-5xl">
            زمان مشاوره خود را
            <span className="bg-gradient-to-l from-amber-400 to-amber-600 bg-clip-text text-transparent">
              {' '}
              رزرو کنید
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
            فرم زیر را تکمیل کنید تا کارشناسان ما در کوتاه‌ترین زمان با شما تماس
            گرفته و زمان مشاوره حضوری را نهایی کنند.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-slate-300">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-amber-400" />
              <span>پاسخ‌گویی سریع</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-amber-400" />
              <span>محرمانگی کامل</span>
            </div>
            <div className="flex items-center gap-2">
              <MessagesSquare className="h-5 w-5 text-amber-400" />
              <span>مشاوره تخصصی</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}