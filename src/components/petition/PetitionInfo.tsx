import { ShieldCheck, Lock, Clock, BadgeCheck } from 'lucide-react'
import Container from '@/components/ui/Container'

const points = [
  {
    icon: Lock,
    title: 'آپلود امن',
    desc: 'فایل‌ها با رمزنگاری و دسترسی محدود نگهداری می‌شوند.',
  },
  {
    icon: ShieldCheck,
    title: 'محرمانگی کامل',
    desc: 'اطلاعات و مدارک شما نزد وکیل محفوظ می‌ماند.',
  },
  {
    icon: Clock,
    title: 'تحویل به‌موقع',
    desc: 'زمان‌بندی دقیق برای تنظیم و ارسال لایحه.',
  },
  {
    icon: BadgeCheck,
    title: 'کیفیت تخصصی',
    desc: 'تنظیم لوایح توسط وکیل با تجربه و تخصص.',
  },
]

export default function PetitionInfo() {
  return (
    <section className="bg-slate-50 py-16">
      <Container>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((p) => (
            <div key={p.title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                <p.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-bold text-slate-900">{p.title}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">{p.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}