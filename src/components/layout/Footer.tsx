import { Link } from 'react-router-dom'
import { Scale, Mail, Phone, MapPin } from 'lucide-react'
import Container from '@/components/ui/Container'
import { PATHS } from '@/routes/paths'
import { site } from '@/data/site'

const quickLinks = [
  { label: 'درباره من', to: PATHS.ABOUT },
  { label: 'مشاوره حضوری', to: PATHS.CONSULTATION },
  { label: 'تنظیم دادخواست و لوایح', to: PATHS.PETITION },
  { label: 'وکالت‌نامه', to: PATHS.POWER_OF_ATTORNEY },
  { label: 'کتب و مقالات', to: PATHS.ARTICLES },
]

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-900 text-slate-300 sm:mt-24">
      <Container>
        <div className="grid gap-8 py-10 sm:grid-cols-2 sm:gap-10 sm:py-14 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500 text-slate-900">
                <Scale className="h-6 w-6" />
              </span>
              <div>
                <div className="text-lg font-bold text-white">{site.office.name}</div>
                <div className="text-xs text-slate-400">{site.lawyer.title}</div>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">
              ارائه خدمات حقوقی تخصصی شامل مشاوره حضوری، تنظیم دادخواست و لوایح،
              و انتشار کتب و مقالات تخصصی. اعتماد شما، سرمایه ماست.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold text-white">دسترسی سریع</h3>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-slate-400 transition-colors hover:text-amber-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold text-white">ارتباط با ما</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                <span dir="ltr">{site.office.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                <span dir="ltr">{site.office.email}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>{site.office.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 py-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} {site.office.name} — تمامی حقوق محفوظ است.
        </div>
      </Container>
    </footer>
  )
}