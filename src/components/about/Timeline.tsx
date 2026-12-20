import Container from '@/components/ui/Container'

const timeline = [
  {
    year: '۱۳۹۰',
    title: 'شروع تحصیل در حقوق',
    desc: 'ورود به دانشگاه و تحصیل در رشته حقوق با تمرکز بر حقوق خصوصی.',
  },
  {
    year: '۱۳۹۵',
    title: 'اخذ پروانه وکالت',
    desc: 'پذیرش در کانون وکلای دادگستری و شروع فعالیت حرفه‌ای.',
  },
  {
    year: '۱۳۹۸',
    title: 'تخصص در تنظیم لوایح',
    desc: 'تمرکز بر نگارش تخصصی دادخواست و لوایح در پرونده‌های پیچیده.',
  },
  {
    year: '۱۴۰۲',
    title: 'انتشار کتب و مقالات',
    desc: 'تالیف و انتشار محتوای تخصصی حقوقی برای افزایش آگاهی عمومی.',
  },
]

export default function Timeline() {
  return (
    <section className="py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold text-amber-600">مسیر حرفه‌ای</span>
          <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">
            سیری در تجربه و تخصص
          </h2>
        </div>

        <div className="relative mt-14">
          <div className="absolute right-4 top-0 hidden h-full w-px bg-slate-200 lg:block" />
          <div className="space-y-8">
            {timeline.map((item, i) => (
              <div
                key={item.year}
                className="relative flex items-start gap-6 lg:pr-16"
              >
                <div className="hidden lg:absolute lg:right-0 lg:flex lg:h-8 lg:w-8 lg:-translate-x-1/2 lg:items-center justify-center">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-amber-500 bg-white text-xs font-bold text-amber-600">
                    {i + 1}
                  </span>
                </div>
                <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-lg">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-700">
                      {item.year}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}