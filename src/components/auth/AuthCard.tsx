import { useState } from 'react'
import { LogIn, UserPlus, Scale } from 'lucide-react'
import LoginForm from './LoginForm'
import RegisterForm from './RegisterForm'

export default function AuthCard() {
  const [tab, setTab] = useState<'login' | 'register'>('login')

  return (
    <div className="grid items-center gap-12 lg:grid-cols-2">
      {/* Visual */}
      <div className="relative hidden lg:block">
        <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-amber-500/20 to-blue-500/20 blur-2xl" />
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 p-10 text-white">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500 text-slate-900">
            <Scale className="h-7 w-7" />
          </span>
          <h2 className="mt-6 text-2xl font-black leading-tight">
            پنل کاربری اختصاصی شما
          </h2>
          <p className="mt-3 leading-8 text-slate-300">
            با عضویت در سایت، درخواست‌های مشاوره و لوایح خود را پیگیری کنید،
            مدارک را مدیریت نمایید و به محتوای تخصصی دسترسی داشته باشید.
          </p>
          <ul className="mt-8 space-y-4 text-sm text-slate-300">
            <li className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              پیگیری آنلاین درخواست‌ها
            </li>
            <li className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              مدیریت امن مدارک
            </li>
            <li className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              دسترسی به مقالات تخصصی
            </li>
          </ul>
        </div>
      </div>

      {/* Form */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-10">
        <div className="mb-6 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1.5">
          <button
            onClick={() => setTab('login')}
            className={`flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition-colors ${
              tab === 'login'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <LogIn className="h-4 w-4" />
            ورود
          </button>
          <button
            onClick={() => setTab('register')}
            className={`flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition-colors ${
              tab === 'register'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <UserPlus className="h-4 w-4" />
            ثبت‌نام
          </button>
        </div>

        {tab === 'login' ? <LoginForm /> : <RegisterForm />}
      </div>
    </div>
  )
}