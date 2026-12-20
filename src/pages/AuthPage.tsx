import { ShieldCheck } from 'lucide-react'
import Container from '@/components/ui/Container'
import AuthCard from '@/components/auth/AuthCard'

export default function AuthPage() {
  return (
    <section className="py-16">
      <Container>
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-sm font-medium text-amber-600">
            <ShieldCheck className="h-4 w-4" />
            ورود امن
          </span>
          <h1 className="mt-4 text-3xl font-black text-slate-900 sm:text-4xl">
            به حساب کاربری خود خوش آمدید
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-slate-600">
            برای پیگیری درخواست‌ها و مدیریت مدارک، وارد حساب خود شوید یا ثبت‌نام
            کنید.
          </p>
        </div>

        <div className="mx-auto max-w-5xl">
          <AuthCard />
        </div>
      </Container>
    </section>
  )
}