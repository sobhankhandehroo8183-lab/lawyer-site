import { useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  UploadCloud,
  X,
  FileText,
  CheckCircle2,
  Loader2,
  CreditCard,
} from 'lucide-react'
import Container from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { petitionSchema, type PetitionFormValues } from '@/lib/schemas'
import { useAppStore } from '@/store/AppStore'
import { useAuth } from '@/context/AuthContext'
import { site } from '@/data/site'

const serviceOptions = [
  { value: 'petition', label: 'تنظیم دادخواست', price: site.pricing.petition },
  { value: 'laihe', label: 'تنظیم لایحه دفاعیه', price: site.pricing.laihe },
  { value: 'shakvaiye', label: 'تنظیم شکواییه', price: site.pricing.shakvaiye },
  { value: 'other', label: 'سایر خدمات حقوقی', price: site.pricing.other },
]

const urgencyOptions = [
  { value: 'normal', label: 'عادی (۳ تا ۵ روز کاری)', multiplier: 1 },
  { value: 'fast', label: 'فوری (۱ تا ۲ روز کاری)', multiplier: site.pricing.fastMultiplier },
]

const inputClass =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-400/40'
const labelClass = 'mb-1.5 block text-sm font-semibold text-slate-700'
const errorClass = 'mt-1 text-xs text-red-600'

export default function PetitionForm() {
  const [files, setFiles] = useState<File[]>([])
  const [submitted, setSubmitted] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const { addRequest, addPayment } = useAppStore()
  const { user } = useAuth()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PetitionFormValues>({
    resolver: zodResolver(petitionSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      serviceType: '',
      urgency: 'normal',
      description: '',
    },
  })

  const serviceType = watch('serviceType')
  const urgency = watch('urgency')

  const totalPrice = useMemo(() => {
    const service = serviceOptions.find((s) => s.value === serviceType)
    const urg = urgencyOptions.find((u) => u.value === urgency)
    if (!service) return 0
    return Math.round(service.price * (urg?.multiplier ?? 1))
  }, [serviceType, urgency])

  const handleFiles = (list: FileList | null) => {
    if (!list) return
    setFiles((prev) => [...prev, ...Array.from(list)])
  }

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const onSubmit = async (data: PetitionFormValues) => {
    await new Promise((r) => setTimeout(r, 800))
    const service = serviceOptions.find((s) => s.value === data.serviceType)

    const created = addRequest({
      userPhone: user?.phone ?? data.phone,
      userName: user?.fullName ?? data.fullName,
      type: 'petition',
      title: `${service?.label ?? 'درخواست حقوقی'} — ${data.description.slice(0, 30)}...`,
      description: data.description,
      price: totalPrice,
      files: files.map((f) => ({ name: f.name, size: f.size })),
    })

    addPayment({
      userPhone: user?.phone ?? data.phone,
      userName: user?.fullName ?? data.fullName,
      requestId: created.id,
      title: `هزینه ${service?.label ?? 'خدمت حقوقی'}`,
      amount: totalPrice,
      status: 'unpaid',
      method: '—',
    })

    setSubmitted(true)
    reset()
    setFiles([])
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
                  برای تکمیل، لطفاً هزینه را پرداخت کنید. درخواست در پنل کاربری
                  شما قابل پیگیری است.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <Button onClick={() => navigate('/checkout')}>
                    <CreditCard className="h-4 w-4" />
                    رفتن به پرداخت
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
                    <label className={labelClass}>نوع خدمت *</label>
                    <select {...register('serviceType')} className={inputClass}>
                      <option value="">انتخاب کنید</option>
                      {serviceOptions.map((s) => (
                        <option key={s.value} value={s.value}>{s.label}</option>
                      ))}
                    </select>
                    {errors.serviceType && <p className={errorClass}>{errors.serviceType.message}</p>}
                  </div>
                </div>

                <div>
                  <label className={labelClass}>فوریت درخواست *</label>
                  <select {...register('urgency')} className={inputClass}>
                    {urgencyOptions.map((u) => (
                      <option key={u.value} value={u.value}>{u.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClass}>توضیحات *</label>
                  <textarea {...register('description')} rows={4} className={inputClass} placeholder="موضوع و جزئیات درخواست خود را بنویسید..." />
                  {errors.description && <p className={errorClass}>{errors.description.message}</p>}
                </div>

                <div>
                  <label className={labelClass}>آپلود مدارک (اختیاری)</label>
                  <div
                    onClick={() => inputRef.current?.click()}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault()
                      handleFiles(e.dataTransfer.files)
                    }}
                    className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center transition-colors hover:border-amber-400 hover:bg-amber-50/40"
                  >
                    <UploadCloud className="h-10 w-10 text-amber-500" />
                    <p className="mt-3 font-semibold text-slate-700">
                      فایل‌ها را اینجا بکشید یا کلیک کنید
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      فرمت‌های PDF، JPG، PNG — حداکثر ۱۰ مگابایت
                    </p>
                    <input
                      ref={inputRef}
                      type="file"
                      multiple
                      accept=".pdf,.jpg,.jpeg,.png"
                      className="hidden"
                      onChange={(e) => handleFiles(e.target.files)}
                    />
                  </div>

                  {files.length > 0 && (
                    <ul className="mt-4 space-y-2">
                      {files.map((f, i) => (
                        <li key={`${f.name}-${i}`} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm">
                          <span className="flex items-center gap-2 truncate text-slate-700">
                            <FileText className="h-4 w-4 shrink-0 text-amber-500" />
                            <span className="truncate">{f.name}</span>
                          </span>
                          <button type="button" onClick={() => removeFile(i)} className="rounded-lg p-1 text-slate-400 hover:bg-red-50 hover:text-red-600">
                            <X className="h-4 w-4" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="flex items-center justify-between rounded-2xl bg-slate-900 px-6 py-4 text-white">
                  <span className="text-sm text-slate-300">هزینه تخمینی</span>
                  <span className="text-xl font-black text-amber-400">
                    {totalPrice > 0 ? `${totalPrice.toLocaleString('fa-IR')} تومان` : '—'}
                  </span>
                </div>

                <Button type="submit" size="lg" disabled={isSubmitting} className="w-full">
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      در حال ارسال...
                    </>
                  ) : (
                    <>
                      <CreditCard className="h-5 w-5" />
                      ثبت درخواست و ادامه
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