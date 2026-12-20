import { useState } from 'react'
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

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
      <Container>
        <div className="flex h-20 items-center justify-between">
          <Link to={PATHS.HOME} className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-amber-400 shadow-lg shadow-slate-900/20">
              <Scale className="h-6 w-6" />
            </span>
            <div className="leading-tight">
              <div className="text-lg font-bold text-slate-900">{site.office.name}</div>
              <div className="text-xs text-slate-500">{site.lawyer.title}</div>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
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

          <div className="hidden items-center gap-3 lg:flex">
            {user ? (
              <>
                {user.role === 'admin' ? (
                  <ButtonLink to={PATHS.ADMIN} variant="outline" size="sm">
                    <ShieldCheck className="h-4 w-4" />
                    پنل مدیریت
                  </ButtonLink>
                ) : (
                  <ButtonLink to={PATHS.DASHBOARD} variant="outline" size="sm">
                    <LayoutDashboard className="h-4 w-4" />
                    پنل کاربری
                  </ButtonLink>
                )}
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-red-300 hover:text-red-600"
                >
                  <LogOut className="h-4 w-4" />
                  خروج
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
            onClick={() => setOpen((v) => !v)}
            aria-label="منو"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {open && (
          <div className="border-t border-slate-200 py-4 lg:hidden">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-4 py-2.5 text-sm font-medium ${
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
            <div className="mt-4 flex flex-col gap-2">
              {user ? (
                <>
                  {user.role === 'admin' ? (
                    <ButtonLink to={PATHS.ADMIN} variant="outline" size="sm">
                      پنل مدیریت
                    </ButtonLink>
                  ) : (
                    <ButtonLink to={PATHS.DASHBOARD} variant="outline" size="sm">
                      پنل کاربری
                    </ButtonLink>
                  )}
                  <button
                    onClick={handleLogout}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700"
                  >
                    <LogOut className="h-4 w-4" />
                    خروج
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
          </div>
        )}
      </Container>
    </header>
  )
}