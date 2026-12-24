import { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, X, Scale, LogOut, LayoutDashboard, ShieldCheck } from 'lucide-react'
import Container from '@/components/ui/Container'
import { ButtonLink } from '@/components/ui/Button'
import { PATHS } from '@/routes/paths'
import { useAuth } from '@/context/AuthContext'
import { site } from '@/data/site'

const navItems = [
  { label: 'درباره من', to: PATHS.ABOUT },
  { label: 'مشاوره حضوری', to: PATHS.CONSULTATION },
  { label: 'تنظیم دادخواست و لوایح', to: PATHS.PETITION },
  { label: 'وکالت‌نامه', to: PATHS.POWER_OF_ATTORNEY },
  { label: 'کتب و مقالات', to: PATHS.ARTICLES },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  // قفل اسکرول صفحه وقتی منوی موبایل باز است
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // بستن با کلید Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const handleLogout = () => {
    logout()
    setOpen(false)
    navigate('/')
  }

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
        <Container>
          <div className="flex h-16 items-center justify-between sm:h-20">
            <Link to={PATHS.HOME} className="flex items-center gap-2 sm:gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-amber-400 shadow-lg shadow-slate-900/20 sm:h-11 sm:w-11">
                <Scale className="h-5 w-5 sm:h-6 sm:w-6" />
              </span>
              <div className="leading-tight">
                <div className="text-sm font-bold text-slate-900 sm:text-lg">
                  {site.office.name}
                </div>
                <div className="hidden text-xs text-slate-500 sm:block">
                  {site.lawyer.title}
                </div>
              </div>
            </Link>

            <nav className="hidden items-center gap-0.5 xl:flex">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `rounded-lg px-2.5 py-2 text-xs font-medium transition-colors 2xl:px-4 2xl:text-sm ${
                      isActive
                        ? 'bg-amber-50 text-amber-700'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="hidden items-center gap-2 lg:flex">
              {user ? (
                <>
                  {user.role === 'admin' ? (
                    <ButtonLink to={PATHS.ADMIN} variant="outline" size="sm">
                      <ShieldCheck className="h-4 w-4" />
                      <span className="hidden sm:inline">پنل مدیریت</span>
                    </ButtonLink>
                  ) : (
                    <ButtonLink to={PATHS.DASHBOARD} variant="outline" size="sm">
                      <LayoutDashboard className="h-4 w-4" />
                      <span className="hidden sm:inline">پنل کاربری</span>
                    </ButtonLink>
                  )}
                  <button
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-red-300 hover:text-red-600 sm:gap-2 sm:px-4 sm:text-sm"
                  >
                    <LogOut className="h-4 w-4" />
                    <span className="hidden sm:inline">خروج</span>
                  </button>
                </>
              ) : (
                <>
                  <ButtonLink to={PATHS.AUTH} variant="outline" size="sm">
                    ورود / عضویت
                  </ButtonLink>
                  <ButtonLink to={PATHS.CONSULTATION} variant="primary" size="sm">
                    درخواست مشاوره
                  </ButtonLink>
                </>
              )}
            </div>

            <button
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 lg:hidden"
              onClick={() => setOpen(true)}
              aria-label="باز کردن منو"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden ${
          open ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        aria-hidden={!open}
      >
        {/* Overlay */}
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity duration-300 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Panel */}
        <aside
          className={`absolute right-0 top-0 flex h-full w-[85%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <Link
              to={PATHS.HOME}
              onClick={() => setOpen(false)}
              className="flex items-center gap-2"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-amber-400">
                <Scale className="h-5 w-5" />
              </span>
              <div className="leading-tight">
                <div className="text-sm font-bold text-slate-900">
                  {site.office.name}
                </div>
                <div className="text-[11px] text-slate-500">
                  {site.lawyer.title}
                </div>
              </div>
            </Link>
            <button
              onClick={() => setOpen(false)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              aria-label="بستن منو"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto px-4 py-4">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-amber-50 text-amber-700'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Drawer Footer */}
          <div className="border-t border-slate-200 p-4">
            {user ? (
              <div className="flex flex-col gap-2">
                {user.role === 'admin' ? (
                  <ButtonLink
                    to={PATHS.ADMIN}
                    variant="outline"
                    size="md"
                    className="w-full"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    پنل مدیریت
                  </ButtonLink>
                ) : (
                  <ButtonLink
                    to={PATHS.DASHBOARD}
                    variant="outline"
                    size="md"
                    className="w-full"
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    پنل کاربری
                  </ButtonLink>
                )}
                <button
                  onClick={handleLogout}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-red-300 hover:text-red-600"
                >
                  <LogOut className="h-4 w-4" />
                  خروج از حساب
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <ButtonLink
                  to={PATHS.AUTH}
                  variant="outline"
                  size="md"
                  className="w-full"
                >
                  ورود / عضویت
                </ButtonLink>
                <ButtonLink
                  to={PATHS.CONSULTATION}
                  variant="primary"
                  size="md"
                  className="w-full"
                >
                  درخواست مشاوره
                </ButtonLink>
              </div>
            )}
          </div>
        </aside>
      </div>
    </>
  )
}