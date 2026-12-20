import { Phone, MapPin, Clock, ShieldCheck } from 'lucide-react'
import Container from '@/components/ui/Container'

const items = [
  {
    icon: Clock,
    title: 'ساعات کاری',
    desc: 'شنبه تا چهارشنبه، ۹ صبح تا ۶ عصر',
  },
  {
    icon: MapPin,
    title: 'آدرس دفتر',
    desc: 'تهران، خیابان ...، ساختمان ...، طبقه ...',
  },
  {
    icon: Phone,
    title: 'تماس مستقیم',
    desc: '۰۲۱ - ۰۰۰۰ ۰۰۰۰',
  },
  {
    icon: ShieldCheck,
    title: 'محرمانگی',
    desc: 'اطلاعات شما کاملاً محرمانه نگهداری می‌شود',
  },
]

export default function ConsultationInfo() {
  return (
    <section className="bg-slate-50 py-16">
      <Container>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-6"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                <item.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-bold text-slate-900">{item.title}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}