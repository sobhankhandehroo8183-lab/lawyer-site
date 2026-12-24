import { Link } from 'react-router-dom'
import { ArrowLeft, MessagesSquare, FileText, BookOpen, Users } from 'lucide-react'
import Container from '@/components/ui/Container'
import { PATHS } from '@/routes/paths'

const services = [
  {
    icon: MessagesSquare,
    title: 'مشاوره حضوری',
    desc: 'رزرو زمان مشاوره، بررسی پرونده و ارائه راهکار حقوقی دقیق و محرمانه.',
    to: PATHS.CONSULTATION,
  },
  {
    icon: FileText,
    title: 'تنظیم دادخواست و لوایح',
    desc: 'ثبت درخواست، آپلود مدارک و دریافت لایحه تخصصی با پیگیری آنلاین.',
    to: PATHS.PETITION,
  },
  {
    icon: BookOpen,
    title: 'کتب و مقالات',
    desc: 'دسترسی به مقالات و کتب تخصصی حقوقی برای افزایش آگاهی حقوقی شما.',
    to: PATHS.ARTICLES,
  },
  {
    icon: Users,
    title: 'عضویت و پنل کاربری',
    desc: 'پیگیری درخواست‌ها، مشاهده وضعیت پرداخت و مدیریت مدارک در پنل اختصاصی.',
    to: PATHS.AUTH,
  },
]

export default function Services() {
  return (
    <section className="py-14 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold text-amber-600 sm:text-sm">خدمات ما</span>
          <h2 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl lg:text-4xl">
            خدمات حقوقی جامع و تخصصی
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:mt-4 sm:text-base">
            هر آنچه برای مسیر حقوقی خود نیاز دارید، در یک مجموعه حرفه‌ای و
            قابل اعتماد.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {services.map((s) => (
            <Link
              key={s.title}
              to={s.to}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-xl hover:shadow-amber-500/10 sm:p-7"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-amber-50 transition-transform duration-300 group-hover:scale-150" />
              <div className="relative">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-amber-400 transition-colors group-hover:bg-amber-500 group-hover:text-slate-900 sm:h-14 sm:w-14">
                  <s.icon className="h-6 w-6 sm:h-7 sm:w-7" />
                </span>
                <h3 className="mt-4 text-base font-bold text-slate-900 sm:mt-5 sm:text-lg">
                  {s.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm sm:leading-7">
                  {s.desc}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-amber-600 sm:mt-4 sm:text-sm">
                  مشاهده
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  )
}