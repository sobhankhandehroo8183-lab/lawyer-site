import { Link } from 'react-router-dom'
import { Home, Search, Scale, ArrowLeft } from 'lucide-react'
import Container from '@/components/ui/Container'
import { ButtonLink } from '@/components/ui/Button'
import { PATHS } from '@/routes/paths'

export default function NotFoundPage() {
  return (
    <section className="relative overflow-hidden bg-slate-900 py-24 text-white lg:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-500/20 blur-3xl" />
        <div className="absolute -bottom-40 right-0 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <Container className="relative">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-sm font-medium text-amber-400">
            <Scale className="h-4 w-4" />
            خطای ۴۰۴
          </span>

          <div className="mt-8 bg-gradient-to-l from-amber-400 to-amber-600 bg-clip-text text-7xl font-black text-transparent sm:text-8xl">
            ۴۰۴
          </div>

          <h1 className="mt-4 text-3xl font-black sm:text-4xl">
            صفحه پیدا نشد
          </h1>
          <p className="mx-auto mt-4 max-w-lg leading-8 text-slate-300">
            صفحه‌ای که به دنبال آن هستید حذف شده، نام آن تغییر کرده یا آدرس آن
            اشتباه وارد شده است. نگران نباشید، می‌توانید از اینجا ادامه دهید.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink to={PATHS.HOME} size="lg">
              <Home className="h-5 w-5" />
              بازگشت به خانه
            </ButtonLink>
            <ButtonLink
              to={PATHS.ARTICLES}
              variant="outline"
              size="lg"
              className="border-slate-600 bg-transparent text-white hover:border-amber-500 hover:text-amber-400"
            >
              <Search className="h-5 w-5" />
              جستجو در مقالات
            </ButtonLink>
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-3">
            {[
              { label: 'مشاوره حضوری', to: PATHS.CONSULTATION },
              { label: 'تنظیم دادخواست و لوایح', to: PATHS.PETITION },
              { label: 'وکالت‌نامه', to: PATHS.POWER_OF_ATTORNEY },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group flex items-center justify-between rounded-2xl border border-slate-700/60 bg-slate-800/60 px-5 py-4 text-sm font-semibold text-slate-200 transition-colors hover:border-amber-500/40 hover:text-amber-400"
              >
                {item.label}
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}