import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff, UserPlus, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { registerSchema, type RegisterFormValues } from '@/lib/schemas'
import { useAuth } from '@/context/AuthContext'

const inputClass =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-400/40'
const labelClass = 'mb-1.5 block text-sm font-semibold text-slate-700'
const errorClass = 'mt-1 text-xs text-red-600'

export default function RegisterForm() {
  const [show, setShow] = useState(false)
  const navigate = useNavigate()
  const { login } = useAuth()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  })

  const onSubmit = async (data: RegisterFormValues) => {
    await new Promise((r) => setTimeout(r, 1000))
    login({
      fullName: data.fullName,
      phone: data.phone,
      role: 'user',
    })
    navigate('/dashboard')
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label className={labelClass}>نام و نام خانوادگی</label>
        <input
          {...register('fullName')}
          className={inputClass}
          placeholder="مثلاً علی رضایی"
        />
        {errors.fullName && <p className={errorClass}>{errors.fullName.message}</p>}
      </div>

      <div>
        <label className={labelClass}>شماره موبایل</label>
        <input
          {...register('phone')}
          className={inputClass}
          placeholder="۰۹۱۲۳۴۵۶۷۸۹"
          dir="ltr"
        />
        {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
      </div>

      <div>
        <label className={labelClass}>ایمیل (اختیاری)</label>
        <input
          {...register('email')}
          className={inputClass}
          placeholder="example@mail.com"
          dir="ltr"
        />
        {errors.email && <p className={errorClass}>{errors.email.message}</p>}
      </div>

      <div>
        <label className={labelClass}>رمز عبور</label>
        <div className="relative">
          <input
            {...register('password')}
            type={show ? 'text' : 'password'}
            className={`${inputClass} pl-12`}
            placeholder="حداقل ۶ کاراکتر"
            dir="ltr"
          />
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        </div>
        {errors.password && <p className={errorClass}>{errors.password.message}</p>}
      </div>

      <div>
        <label className={labelClass}>تکرار رمز عبور</label>
        <input
          {...register('confirmPassword')}
          type={show ? 'text' : 'password'}
          className={inputClass}
          placeholder="رمز عبور را دوباره وارد کنید"
          dir="ltr"
        />
        {errors.confirmPassword && (
          <p className={errorClass}>{errors.confirmPassword.message}</p>
        )}
      </div>

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full">
        {isSubmitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            در حال ثبت‌نام...
          </>
        ) : (
          <>
            <UserPlus className="h-5 w-5" />
            ایجاد حساب کاربری
          </>
        )}
      </Button>
    </form>
  )
}