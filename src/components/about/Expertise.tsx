import { Gavel, FileText, MessagesSquare, BookOpen } from 'lucide-react'
import Container from '@/components/ui/Container'

const areas = [
  {
    icon: Gavel,
    title: 'دعاوی حقوقی و کیفری',
    desc: 'وکالت و پیگیری پرونده‌های حقوقی و کیفری با دقت و تجربه بالا.',
  },
  {
    icon: FileText,
    title: 'تنظیم دادخواست و لوایح',
    desc: 'نگارش تخصصی دادخواست، لایحه و شکواییه مطابق با اصول حقوقی.',
  },
  {
    icon: MessagesSquare,
    title: 'مشاوره حضوری',
    desc: 'ارائه مشاوره دقیق و محرمانه با بررسی کامل ابعاد پرونده.',
  },
  {
    icon: BookOpen,
    title: 'پژوهش و تالیف',
    desc: 'انتشار کتب و مقالات تخصصی در حوزه حقوق و قوانین.',
  },
]

export default function Expertise() {
  return (
    <section className="bg-slate-50 py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold text-amber-600">حوزه‌های تخصصی</span>
          <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">
            تخصص‌هایی که در خدمت شماست
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {areas.map((a) => (
            <div
              key={a.title}
              className="group rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-xl hover:shadow-amber-500/10"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 text-amber-400 transition-colors group-hover:bg-amber-500 group-hover:text-slate-900">
                <a.icon className="h-7 w-7" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-slate-900">{a.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">{a.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}