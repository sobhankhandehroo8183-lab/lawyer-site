import { Award, Scale, ShieldCheck } from 'lucide-react'
import Container from '@/components/ui/Container'

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-slate-900 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 right-0 h-80 w-80 rounded-full bg-amber-500/20 blur-3xl" />
        <div className="absolute -bottom-32 left-0 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
      </div>

      <Container className="relative">
        <div className="py-20 text-center lg:py-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-sm font-medium text-amber-400">
            <Scale className="h-4 w-4" />
            درباره من
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-black leading-tight sm:text-5xl">
            وکیل دادگستری با تعهد به
            <span className="bg-gradient-to-l from-amber-400 to-amber-600 bg-clip-text text-transparent">
              {' '}
              عدالت و تخصص
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
            سال‌ها تجربه در پرونده‌های حقوقی، تنظیم لوایح تخصصی و مشاوره به
            مراجعین، با هدف احیای حق و ایجاد اطمینان در مسیر حقوقی شما.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-slate-300">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-amber-400" />
              <span>تخصص و تجربه</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-amber-400" />
              <span>محرمانگی کامل</span>
            </div>
            <div className="flex items-center gap-2">
              <Scale className="h-5 w-5 text-amber-400" />
              <span>عدالت‌محوری</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}