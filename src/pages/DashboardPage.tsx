import { useState } from 'react'
import Container from '@/components/ui/Container'
import DashboardSidebar, {
  type DashboardTab,
} from '@/components/dashboard/DashboardSidebar'
import DashboardStats from '@/components/dashboard/DashboardStats'
import DashboardRequests from '@/components/dashboard/DashboardRequests'
import DashboardPayments from '@/components/dashboard/DashboardPayments'
import DashboardFiles from '@/components/dashboard/DashboardFiles'
import { UserCircle2 } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

export default function DashboardPage() {
  const { user } = useAuth()
  const [tab, setTab] = useState<DashboardTab>('overview')

  const renderContent = () => {
    switch (tab) {
      case 'overview':
        return (
          <>
            <DashboardStats />
            <DashboardRequests />
            <DashboardPayments />
            <DashboardFiles />
          </>
        )
      case 'requests':
        return <DashboardRequests />
      case 'payments':
        return <DashboardPayments />
      case 'files':
        return <DashboardFiles />
    }
  }

  return (
    <section className="py-12">
      <Container>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 text-amber-400">
              <UserCircle2 className="h-8 w-8" />
            </span>
            <div>
              <h1 className="text-2xl font-black text-slate-900">پنل کاربری</h1>
              <p className="text-sm text-slate-500">
                خوش آمدید، {user?.fullName || 'کاربر'} — درخواست‌ها و پرداخت‌های خود را مدیریت کنید.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <DashboardSidebar active={tab} onChange={setTab} />
          </div>

          <div className="space-y-6 lg:col-span-3">{renderContent()}</div>
        </div>
      </Container>
    </section>
  )
}