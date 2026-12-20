import { ArrowLeft, ShieldCheck, Scale, FileText } from 'lucide-react'
import Container from '@/components/ui/Container'
import { ButtonLink } from '@/components/ui/Button'
import { PATHS } from '@/routes/paths'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-900 text-white">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-amber-500/20 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <Container className="relative">
        <div className="grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
          {/* Text */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-sm font-medium text-amber-400">
              <ShieldCheck className="h-4 w-4" />
              خدمات حقوقی تخصصی و محرمانه
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              حق شما،
              <span className="bg-gradient-to-l from-amber-400 to-amber-600 bg-clip-text text-transparent">
                {' '}
                با تخصص
              </span>{' '}
              احیا می‌شود
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              وکیل دادگستری با سال‌ها تجربه در مشاوره حضوری، تنظیم دادخواست و
              لوایح، و انتشار کتب و مقالات تخصصی، در کنار شماست تا مسیر حقوقی
              خود را مطمئن طی کنید.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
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

            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <Scale className="h-5 w-5 text-amber-400" />
                <span>سال‌ها تجربه تخصصی</span>
              </div>
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-amber-400" />
                <span>تنظیم دقیق لوایح</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-amber-400" />
                <span>حفظ محرمانگی مدارک</span>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative hidden lg:block">
            <div className="relative mx-auto h-[420px] w-full max-w-md">
              <div className="absolute inset-0 rotate-3 rounded-3xl bg-gradient-to-br from-amber-500/30 to-blue-500/20 blur-2xl" />
              <div className="relative flex h-full flex-col justify-between rounded-3xl border border-slate-700/60 bg-slate-800/70 p-8 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500 text-slate-900">
                    <Scale className="h-6 w-6" />
                  </span>
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-400">
                    آنلاین و حضوری
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="rounded-2xl bg-slate-900/60 p-4">
                    <div className="text-xs text-slate-400">مشاوره حضوری</div>
                    <div className="mt-1 text-sm font-semibold text-white">
                      رزرو زمان و پیگیری آنلاین
                    </div>
                  </div>
                  <div className="rounded-2xl bg-slate-900/60 p-4">
                    <div className="text-xs text-slate-400">تنظیم لوایح</div>
                    <div className="mt-1 text-sm font-semibold text-white">
                      آپلود امن مدارک و پرداخت آنلاین
                    </div>
                  </div>
                  <div className="rounded-2xl bg-slate-900/60 p-4">
                    <div className="text-xs text-slate-400">کتب و مقالات</div>
                    <div className="mt-1 text-sm font-semibold text-white">
                      دسترسی به محتوای تخصصی
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}