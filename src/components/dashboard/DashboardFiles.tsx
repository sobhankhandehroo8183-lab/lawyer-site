import { FileText, Download } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useAppStore } from '@/store/AppStore'

export default function DashboardFiles() {
  const { user } = useAuth()
  const { requests } = useAppStore()

  const myFiles = requests
    .filter((r) => r.userPhone === user?.phone)
    .flatMap((r) => r.files)

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <h3 className="text-lg font-bold text-slate-900">مدارک آپلودشده</h3>

      {myFiles.length === 0 ? (
        <p className="mt-4 text-sm text-slate-500">مدرکی آپلود نشده است.</p>
      ) : (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {myFiles.map((f, i) => (
            <li
              key={`${f.name}-${i}`}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                  <FileText className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-slate-900">{f.name}</div>
                  <div className="text-xs text-slate-500">
                    {(f.size / 1024).toFixed(0)} کیلوبایت
                  </div>
                </div>
              </div>
              <button className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-white hover:text-amber-600">
                <Download className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}