import { ArrowLeft, ShieldCheck, Scale, FileText } from 'lucide-react'
import Container from '@/components/ui/Container'
import { ButtonLink } from '@/components/ui/Button'
import { PATHS } from '@/routes/paths'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-right bg-no-repeat sm:bg-center"
        style={{
          backgroundImage: `url(${import.meta.env.BASE_URL}hero-bg.jpg.png)`,
        }}
      />

      {/* Dark overlays for readability & luxury feel */}
      <div className="absolute inset-0 bg-gradient-to-l from-slate-950/95 via-slate-950/80 to-slate-950/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/60" />

      {/* Subtle amber glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 right-1/4 h-96 w-96 rounded-full bg-amber-500/15 blur-3xl" />
      </div>

      <Container className="relative">
        <div className="grid min-h-[560px] items-center gap-10 py-16 sm:min-h-[620px] sm:py-20 lg:min-h-[680px] lg:grid-cols-2 lg:py-24">
          {/* Text */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-slate-950/60 px-3 py-1.5 text-xs font-medium text-amber-400 backdrop-blur-md sm:px-4 sm:text-sm">
              <ShieldCheck className="h-4 w-4" />
              خدمات حقوقی تخصصی و محرمانه
            </span>

            <h1 className="mt-5 text-3xl font-black leading-tight drop-shadow-lg sm:mt-6 sm:text-4xl lg:text-6xl">
              حق شما،
              <span className="bg-gradient-to-l from-amber-300 to-amber-500 bg-clip-text text-transparent">
                {' '}
                با تخصص
              </span>{' '}
              احیا می‌شود
            </h1>

            <p className="mt-5 max-w-xl text-base leading-8 text-slate-200 sm:mt-6 sm:text-lg">
              وکیل دادگستری با سال‌ها تجربه در مشاوره حضوری، تنظیم دادخواست و
              لوایح، و انتشار کتب و مقالات تخصصی، در کنار شماست تا مسیر حقوقی
              خود را مطمئن طی کنید.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
              <ButtonLink to={PATHS.CONSULTATION} size="lg">
                درخواست مشاوره
                <ArrowLeft className="h-5 w-5" />
              </ButtonLink>
              <ButtonLink
                to={PATHS.PETITION}
                variant="outline"
                size="lg"
                className="border-amber-500/40 bg-slate-950/50 text-white backdrop-blur-md hover:border-amber-400 hover:bg-amber-500/10 hover:text-amber-300"
              >
                تنظیم دادخواست
              </ButtonLink>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 text-xs text-slate-300 sm:mt-10 sm:gap-6 sm:text-sm">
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

          {/* Glass Visual Card */}
          <div className="relative hidden lg:block">
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute inset-0 rotate-3 rounded-3xl bg-gradient-to-br from-amber-500/30 to-blue-500/20 blur-2xl" />
              <div className="relative flex flex-col justify-between rounded-3xl border border-amber-500/20 bg-slate-950/60 p-8 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20">
                    <Scale className="h-6 w-6" />
                  </span>
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-400">
                    آنلاین و حضوری
                  </span>
                </div>

                <div className="mt-8 space-y-4">
                  <div className="rounded-2xl border border-white/5 bg-slate-900/70 p-4">
                    <div className="text-xs text-slate-400">مشاوره حضوری</div>
                    <div className="mt-1 text-sm font-semibold text-white">
                      رزرو زمان و پیگیری آنلاین
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/5 bg-slate-900/70 p-4">
                    <div className="text-xs text-slate-400">تنظیم لوایح</div>
                    <div className="mt-1 text-sm font-semibold text-white">
                      آپلود امن مدارک و پرداخت آنلاین
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/5 bg-slate-900/70 p-4">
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