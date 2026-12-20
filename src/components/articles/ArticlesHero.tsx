import { BookOpen } from 'lucide-react'
import Container from '@/components/ui/Container'

export default function ArticlesHero() {
  return (
    <section className="relative overflow-hidden bg-slate-900 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-0 h-80 w-80 rounded-full bg-amber-500/20 blur-3xl" />
        <div className="absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
      </div>

      <Container className="relative">
        <div className="py-20 text-center lg:py-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-sm font-medium text-amber-400">
            <BookOpen className="h-4 w-4" />
            کتب و مقالات
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-black leading-tight sm:text-5xl">
            دانش حقوقی،
            <span className="bg-gradient-to-l from-amber-400 to-amber-600 bg-clip-text text-transparent">
              {' '}
              در دسترس شما
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
            مجموعه‌ای از مقالات و کتب تخصصی حقوقی برای افزایش آگاهی و آشنایی با
            قوانین و مقررات.
          </p>
        </div>
      </Container>
    </section>
  )
}