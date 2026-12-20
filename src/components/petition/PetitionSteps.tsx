import { ClipboardList, Upload, FileCheck2, CreditCard } from 'lucide-react'
import Container from '@/components/ui/Container'

const steps = [
  {
    icon: ClipboardList,
    title: 'ثبت درخواست',
    desc: 'فرم درخواست را با جزئیات پر کنید.',
  },
  {
    icon: Upload,
    title: 'آپلود مدارک',
    desc: 'مدارک خود را به صورت امن بارگذاری کنید.',
  },
  {
    icon: FileCheck2,
    title: 'بررسی و تنظیم',
    desc: 'لایحه تخصصی توسط وکیل تنظیم می‌شود.',
  },
  {
    icon: CreditCard,
    title: 'پرداخت و دریافت',
    desc: 'هزینه را پرداخت و لایحه را دریافت کنید.',
  },
]

export default function PetitionSteps() {
  return (
    <section className="py-16">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold text-amber-600">فرآیند کار</span>
          <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">
            تنها در ۴ گام ساده
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className="relative rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-500/10"
            >
              <span className="absolute -top-3 right-6 rounded-full bg-amber-500 px-3 py-0.5 text-xs font-bold text-slate-900">
                گام {i + 1}
              </span>
              <span className="mt-2 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-amber-400">
                <s.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-bold text-slate-900">{s.title}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}