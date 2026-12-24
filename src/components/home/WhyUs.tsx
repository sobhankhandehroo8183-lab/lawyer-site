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
    <section className="bg-slate-50 py-14 sm:py-20">
      <Container>
        <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-2">
          <div>
            <span className="text-xs font-bold text-amber-600 sm:text-sm">چرا ما؟</span>
            <h2 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl lg:text-4xl">
              اعتماد شما، اولویت ماست
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:mt-4 sm:text-base sm:leading-8">
              در مسائل حقوقی، انتخاب یک وکیل مطمئن مهم‌ترین تصمیم است. ما با
              شفافیت، تخصص و احترام به محرمانگی، در کنار شما هستیم.
            </p>

            <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-6">
              {reasons.map((r) => (
                <div key={r.title} className="flex gap-3 sm:gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600 sm:h-11 sm:w-11">
                    <r.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                      {r.title}
                    </h3>
                    <p className="mt-1 text-xs leading-6 text-slate-600 sm:text-sm">
                      {r.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-8">
              <div className="space-y-3 sm:space-y-5">
                <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-3 sm:p-4">
                  <span className="text-xs font-medium text-slate-700 sm:text-sm">
                    مشاوره حضوری
                  </span>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                    فعال
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-3 sm:p-4">
                  <span className="text-xs font-medium text-slate-700 sm:text-sm">
                    تنظیم لوایح
                  </span>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                    فعال
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-3 sm:p-4">
                  <span className="text-xs font-medium text-slate-700 sm:text-sm">
                    پنل کاربری
                  </span>
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">
                    فعال
                  </span>
                </div>
                <div className="rounded-2xl bg-slate-900 p-5 text-center text-white sm:p-6">
                  <div className="text-xs text-slate-400 sm:text-sm">
                    اولین قدم را بردارید
                  </div>
                  <div className="mt-1 text-base font-bold sm:text-lg">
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