import { useState } from 'react'
import Container from '@/components/ui/Container'
import AdminLayout from '@/components/admin/AdminLayout'
import AdminOverview from '@/components/admin/AdminOverview'
import AdminRequests from '@/components/admin/AdminRequests'
import AdminUsers from '@/components/admin/AdminUsers'
import AdminPayments from '@/components/admin/AdminPayments'
import AdminArticles from '@/components/admin/AdminArticles'
import AdminSettings from '@/components/admin/AdminSettings'
import { ShieldCheck } from 'lucide-react'

type Tab = 'overview' | 'requests' | 'users' | 'payments' | 'articles' | 'settings'

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>('overview')

  const renderContent = () => {
    switch (tab) {
      case 'overview':
        return <AdminOverview />
      case 'requests':
        return <AdminRequests />
      case 'users':
        return <AdminUsers />
      case 'payments':
        return <AdminPayments />
      case 'articles':
        return <AdminArticles />
      case 'settings':
        return <AdminSettings />
    }
  }

  return (
    <section className="py-8 sm:py-12">
      <Container>
        <div className="mb-6 flex items-center gap-3 sm:mb-8 sm:gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-amber-400 sm:h-14 sm:w-14">
            <ShieldCheck className="h-6 w-6 sm:h-8 sm:w-8" />
          </span>
          <div>
            <h1 className="text-xl font-black text-slate-900 sm:text-2xl">
              پنل مدیریت
            </h1>
            <p className="text-xs text-slate-500 sm:text-sm">
              مدیریت کاربران، درخواست‌ها، پرداخت‌ها، مقالات و تنظیمات سئو
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:gap-6 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <AdminLayout active={tab} onChange={setTab} />
          </div>
          <div className="lg:col-span-3">{renderContent()}</div>
        </div>
      </Container>
    </section>
  )
}