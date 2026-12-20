import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff, LogIn, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { loginSchema, type LoginFormValues } from '@/lib/schemas'
import { useAuth } from '@/context/AuthContext'
import { site } from '@/data/site'

const inputClass =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-400/40'
const labelClass = 'mb-1.5 block text-sm font-semibold text-slate-700'
const errorClass = 'mt-1 text-xs text-red-600'

export default function LoginForm() {
  const [show, setShow] = useState(false)
  const [serverError, setServerError] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()

  const from = (location.state as { from?: string } | null)?.from

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { phone: '', password: '' },
  })

  const onSubmit = async (data: LoginFormValues) => {
    setServerError('')
    await new Promise((r) => setTimeout(r, 900))

    // ورود مدیر
    if (
      data.phone === site.adminSeed.phone &&
      data.password === site.adminSeed.password
    ) {
      login({
        fullName: site.adminSeed.fullName,
        phone: site.adminSeed.phone,
        role: 'admin',
      })
      navigate(from || '/admin', { replace: true })
      return
    }

    // ورود کاربر عادی
    if (data.password.length >= 6) {
      login({
        fullName: 'کاربر نمونه',
        phone: data.phone,
        role: 'user',
      })
      navigate(from || '/dashboard', { replace: true })
      return
    }

    setServerError('شماره موبایل یا رمز عبور اشتباه است')
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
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
        <label className={labelClass}>رمز عبور</label>
        <div className="relative">
          <input
            {...register('password')}
            type={show ? 'text' : 'password'}
            className={`${inputClass} pl-12`}
            placeholder="••••••••"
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

      {serverError && (
        <p className="rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-700">
          {serverError}
        </p>
      )}

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full">
        {isSubmitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            در حال ورود...
          </>
        ) : (
          <>
            <LogIn className="h-5 w-5" />
            ورود به حساب
          </>
        )}
      </Button>

      <div className="rounded-xl bg-slate-50 px-4 py-3 text-xs leading-6 text-slate-500">
        <div className="font-semibold text-slate-700">ورود آزمایشی:</div>
        <div>
          مدیر: <span dir="ltr">{site.adminSeed.phone}</span> /{' '}
          <span dir="ltr">{site.adminSeed.password}</span>
        </div>
        <div>کاربر عادی: هر شماره موبایل معتبر + رمز حداقل ۶ کاراکتر</div>
      </div>
    </form>
  )
}