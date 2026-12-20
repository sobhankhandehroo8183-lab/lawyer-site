import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import Container from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { consultationSchema, type ConsultationFormValues } from '@/lib/schemas'
import { toPersianDigits } from '@/lib/format'
import { useAppStore } from '@/store/AppStore'
import { useAuth } from '@/context/AuthContext'
import { site } from '@/data/site'

const timeOptions = ['۹:۰۰', '۱۰:۰۰', '۱۱:۰۰', '۱۲:۰۰', '۱۴:۰۰', '۱۵:۰۰', '۱۶:۰۰', '۱۷:۰۰']

const inputClass =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-400/40'
const labelClass = 'mb-1.5 block text-sm font-semibold text-slate-700'
const errorClass = 'mt-1 text-xs text-red-600'

export default function ConsultationForm() {
  const [submitted, setSubmitted] = useState(false)
  const { addRequest } = useAppStore()
  const { user } = useAuth()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ConsultationFormValues>({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      subject: '',
      preferredDate: '',
      preferredTime: '',
      description: '',
    },
  })

  const onSubmit = async (data: ConsultationFormValues) => {
    await new Promise((r) => setTimeout(r, 700))

    addRequest({
      userPhone: user?.phone ?? data.phone,
      userName: user?.fullName ?? data.fullName,
      type: 'consultation',
      title: `مشاوره حضوری — ${data.subject}`,
      description: data.description,
      price: site.pricing.consultation,
      files: [],
    })

    setSubmitted(true)
    reset()
  }

  return (
    <section className="py-16">
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-10">
            {submitted ? (
              <div className="py-10 text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-9 w-9" />
                </span>
                <h3 className="mt-5 text-2xl font-black text-slate-900">
                  درخواست شما ثبت شد
                </h3>
                <p className="mx-auto mt-3 max-w-md text-slate-600">
                  درخواست مشاوره شما در پنل کاربری قابل پیگیری است.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <Button onClick={() => navigate('/dashboard')}>
                    مشاهده در پنل کاربری
                  </Button>
                  <Button variant="outline" onClick={() => setSubmitted(false)}>
                    ثبت درخواست جدید
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>نام و نام خانوادگی *</label>
                    <input {...register('fullName')} className={inputClass} placeholder="مثلاً علی رضایی" />
                    {errors.fullName && <p className={errorClass}>{errors.fullName.message}</p>}
                  </div>
                  <div>
                    <label className={labelClass}>شماره موبایل *</label>
                    <input {...register('phone')} className={inputClass} placeholder="۰۹۱۲۳۴۵۶۷۸۹" dir="ltr" />
                    {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>ایمیل (اختیاری)</label>
                    <input {...register('email')} className={inputClass} placeholder="example@mail.com" dir="ltr" />
                    {errors.email && <p className={errorClass}>{errors.email.message}</p>}
                  </div>
                  <div>
                    <label className={labelClass}>موضوع مشاوره *</label>
                    <input {...register('subject')} className={inputClass} placeholder="مثلاً دعاوی ملکی" />
                    {errors.subject && <p className={errorClass}>{errors.subject.message}</p>}
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>تاریخ مورد نظر *</label>
                    <input type="date" {...register('preferredDate')} className={inputClass} />
                    {errors.preferredDate && <p className={errorClass}>{errors.preferredDate.message}</p>}
                  </div>
                  <div>
                    <label className={labelClass}>ساعت مورد نظر *</label>
                    <select {...register('preferredTime')} className={inputClass}>
                      <option value="">انتخاب کنید</option>
                      {timeOptions.map((t) => (
                        <option key={t} value={t}>{toPersianDigits(t)}</option>
                      ))}
                    </select>
                    {errors.preferredTime && <p className={errorClass}>{errors.preferredTime.message}</p>}
                  </div>
                </div>

                <div>
                  <label className={labelClass}>توضیحات *</label>
                  <textarea {...register('description')} rows={4} className={inputClass} placeholder="خلاصه‌ای از موضوع و نیاز خود را بنویسید..." />
                  {errors.description && <p className={errorClass}>{errors.description.message}</p>}
                </div>

                <div className="rounded-2xl bg-slate-50 px-5 py-4 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">هزینه مشاوره</span>
                    <span className="font-bold text-slate-900">
                      {site.pricing.consultation.toLocaleString('fa-IR')} تومان
                    </span>
                  </div>
                </div>

                <Button type="submit" size="lg" disabled={isSubmitting} className="w-full">
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      در حال ارسال...
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5" />
                      ثبت درخواست مشاوره
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}