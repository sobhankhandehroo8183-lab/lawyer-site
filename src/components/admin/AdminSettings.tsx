import { useEffect, useState } from 'react'
import { Save, Search } from 'lucide-react'
import { Button } from '@/components/ui/Button'

interface SeoSettings {
  siteTitle: string
  siteDescription: string
  keywords: string
}

const STORAGE_KEY = 'admin-seo-settings'

const defaults: SeoSettings = {
  siteTitle: 'وکیل دادگستری — مشاوره و تنظیم لوایح',
  siteDescription:
    'ارائه خدمات حقوقی تخصصی شامل مشاوره حضوری، تنظیم دادخواست و لوایح، و انتشار کتب و مقالات.',
  keywords: 'وکیل, دادگستری, مشاوره حقوقی, دادخواست, لایحه, حقوقی',
}

const inputClass =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-400/40'
const labelClass = 'mb-1.5 block text-sm font-semibold text-slate-700'

export default function AdminSettings() {
  const [settings, setSettings] = useState<SeoSettings>(defaults)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      try {
        setSettings({ ...defaults, ...JSON.parse(raw) })
      } catch {
        // ignore
      }
    }
  }, [])

  const handleSave = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
            <Search className="h-6 w-6" />
          </span>
          <div>
            <h3 className="text-lg font-bold text-slate-900">تنظیمات سئو</h3>
            <p className="text-sm text-slate-500">
              عنوان، توضیحات و کلمات کلیدی سایت را مدیریت کنید
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-5">
          <div>
            <label className={labelClass}>عنوان سایت</label>
            <input
              value={settings.siteTitle}
              onChange={(e) =>
                setSettings({ ...settings, siteTitle: e.target.value })
              }
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>توضیحات سایت</label>
            <textarea
              rows={3}
              value={settings.siteDescription}
              onChange={(e) =>
                setSettings({ ...settings, siteDescription: e.target.value })
              }
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>کلمات کلیدی (با کاما جدا کنید)</label>
            <input
              value={settings.keywords}
              onChange={(e) =>
                setSettings({ ...settings, keywords: e.target.value })
              }
              className={inputClass}
            />
          </div>

          <div className="flex items-center gap-3">
            <Button onClick={handleSave}>
              <Save className="h-4 w-4" />
              ذخیره تنظیمات
            </Button>
            {saved && (
              <span className="text-sm font-medium text-emerald-600">
                تنظیمات با موفقیت ذخیره شد
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}