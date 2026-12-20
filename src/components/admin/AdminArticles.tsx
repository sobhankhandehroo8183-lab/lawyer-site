import { Plus, Pencil, Trash2 } from 'lucide-react'
import { articles } from '@/data/articles'
import { Button } from '@/components/ui/Button'

export default function AdminArticles() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 p-6">
        <div>
          <h3 className="text-lg font-bold text-slate-900">مدیریت مقالات (CMS)</h3>
          <p className="mt-1 text-sm text-slate-500">
            افزودن، ویرایش و حذف مقالات و کتب
          </p>
        </div>
        <Button size="sm">
          <Plus className="h-4 w-4" />
          مقاله جدید
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-right text-sm">
          <thead className="bg-slate-50 text-xs text-slate-500">
            <tr>
              <th className="px-6 py-3 font-medium">عنوان</th>
              <th className="px-6 py-3 font-medium">دسته‌بندی</th>
              <th className="px-6 py-3 font-medium">تاریخ</th>
              <th className="px-6 py-3 font-medium">عملیات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {articles.map((a) => (
              <tr key={a.id} className="hover:bg-slate-50">
                <td className="px-6 py-4 font-medium text-slate-900">{a.title}</td>
                <td className="px-6 py-4 text-slate-600">{a.category}</td>
                <td className="px-6 py-4 text-slate-500">{a.date}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button className="rounded-lg p-2 text-slate-400 hover:bg-amber-50 hover:text-amber-600">
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}