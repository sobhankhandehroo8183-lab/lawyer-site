import { ClipboardCheck, FileSignature, ShieldCheck, Scale } from 'lucide-react'
import Container from '@/components/ui/Container'

const items = [
  {
    icon: ClipboardCheck,
    title: 'تکمیل فرم',
    desc: 'اطلاعات موکل و موضوع پرونده را وارد کنید.',
  },
  {
    icon: FileSignature,
    title: 'آپلود مدارک',
    desc: 'کارت ملی و مستندات پرونده را بارگذاری کنید.',
  },
  {
    icon: ShieldCheck,
    title: 'بررسی و تنظیم',
    desc: 'وکالت‌نامه توسط وکیل تنظیم و بررسی می‌شود.',
  },
  {
    icon: Scale,
    title: 'امضای نهایی',
    desc: 'وکالت‌نامه برای امضای حضوری یا الکترونیکی آماده می‌شود.',
  },
]

export default function PoAInfo() {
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