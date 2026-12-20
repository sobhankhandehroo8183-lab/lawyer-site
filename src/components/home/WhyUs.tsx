import { CheckCircle2, Lock, Clock, Award } from 'lucide-react'
import Container from '@/components/ui/Container'

const reasons = [
  {
    icon: Award,
    title: 'تخصص و تجربه',
    desc: 'سال‌ها تجربه در پرونده‌های حقوقی و تنظیم لوایح تخصصی با دقت بالا.',
  },
  {
    icon: Lock,
    title: 'محرمانگی کامل',
    desc: 'مدارک و اطلاعات شما با بالاترین سطح امنیت نگهداری و محافظت می‌شود.',
  },
  {
    icon: Clock,
    title: 'پیگیری آنلاین',
    desc: 'وضعیت درخواست‌ها و پرداخت‌ها را در هر لحظه از پنل کاربری ببینید.',
  },
  {
    icon: CheckCircle2,
    title: 'شفافیت کامل',
    desc: 'هزینه‌ها، مراحل کار و زمان‌بندی از ابتدا شفاف و مشخص است.',
  },
]

export default function WhyUs() {
  return (
    <section className="bg-slate-50 py-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-sm font-bold text-amber-600">چرا ما؟</span>
            <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">
              اعتماد شما، اولویت ماست
            </h2>
            <p className="mt-4 leading-8 text-slate-600">
              در مسائل حقوقی، انتخاب یک وکیل مطمئن مهم‌ترین تصمیم است. ما با
              شفافیت، تخصص و احترام به محرمانگی، در کنار شما هستیم.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {reasons.map((r) => (
                <div key={r.title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                    <r.icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-900">{r.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-900/5">
              <div className="space-y-5">
                <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
                  <span className="text-sm font-medium text-slate-700">مشاوره حضوری</span>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                    فعال
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
                  <span className="text-sm font-medium text-slate-700">تنظیم لوایح</span>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                    فعال
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
                  <span className="text-sm font-medium text-slate-700">پنل کاربری</span>
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">
                    به‌زودی
                  </span>
                </div>
                <div className="rounded-2xl bg-slate-900 p-6 text-center text-white">
                  <div className="text-sm text-slate-400">اولین قدم را بردارید</div>
                  <div className="mt-1 text-lg font-bold">
                    مشاوره اولیه رایگان است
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