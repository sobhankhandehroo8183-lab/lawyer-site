import { CheckCircle2 } from 'lucide-react'
import Container from '@/components/ui/Container'

const highlights = [
  'دارای پروانه وکالت از کانون وکلای دادگستری',
  'تخصص در دعاوی حقوقی، کیفری و تنظیم لوایح',
  'سابقه همکاری با موسسات حقوقی معتبر',
  'تدریس و انتشار مقالات تخصصی حقوقی',
]

export default function Bio() {
  return (
    <section className="py-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-5">
          {/* Visual */}
          <div className="lg:col-span-2">
            <div className="relative mx-auto max-w-sm">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-amber-500/20 to-blue-500/20 blur-2xl" />
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
                <div className="flex h-80 items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900">
                  <div className="text-center">
                    <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-amber-500 text-slate-900">
                      <span className="text-4xl font-black">و</span>
                    </div>
                    <div className="mt-4 text-lg font-bold text-white">
                      وکیل دادگستری
                    </div>
                    <div className="text-sm text-slate-400">
                      مشاوره و تنظیم لوایح
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4">
                  <span className="text-sm font-medium text-slate-600">
                    عضو کانون وکلای دادگستری
                  </span>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                    تایید شده
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="lg:col-span-3">
            <span className="text-sm font-bold text-amber-600">بیوگرافی حرفه‌ای</span>
            <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">
              مسیر حرفه‌ای من در خدمت حقوق شما
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              از سال‌ها پیش با ورود به عرصه وکالت، هدفم ارائه خدمات حقوقی دقیق،
              شفاف و قابل اعتماد به مراجعین بوده است. در طول این مسیر، پرونده‌های
              متعددی را با موفقیت پیش برده‌ام و همواره تلاش کرده‌ام تا حق موکلین
              با کمترین دغدغه احیا شود.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              علاوه بر وکالت، به تنظیم لوایح تخصصی، مشاوره حقوقی و انتشار محتوای
              آموزشی نیز پرداخته‌ام تا آگاهی حقوقی جامعه افزایش یابد.
            </p>

            <ul className="mt-8 space-y-3">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}