import { CheckCircle2, Clock, MessagesSquare } from 'lucide-react'
import { useAppStore, type RequestStatus } from '@/store/AppStore'

const statusMap = {
  pending: { label: 'در انتظار', cls: 'bg-amber-100 text-amber-700', icon: Clock },
  in_progress: { label: 'در حال انجام', cls: 'bg-blue-100 text-blue-700', icon: MessagesSquare },
  done: { label: 'تکمیل شده', cls: 'bg-emerald-100 text-emerald-700', icon: CheckCircle2 },
}

const typeLabel = {
  consultation: 'مشاوره',
  petition: 'لایحه',
  poa: 'وکالت‌نامه',
}

export default function AdminRequests() {
  const { requests, updateRequestStatus } = useAppStore()

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-900">مدیریت درخواست‌ها</h3>
        <p className="mt-1 text-sm text-slate-500">
          وضعیت درخواست‌ها را تغییر دهید
        </p>
      </div>

      {requests.length === 0 ? (
        <p className="p-6 text-sm text-slate-500">درخواستی ثبت نشده است.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-right text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-6 py-3 font-medium">کاربر</th>
                <th className="px-6 py-3 font-medium">نوع</th>
                <th className="px-6 py-3 font-medium">عنوان</th>
                <th className="px-6 py-3 font-medium">تاریخ</th>
                <th className="px-6 py-3 font-medium">وضعیت</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {requests.map((r) => {
                const s = statusMap[r.status]
                return (
                  <tr key={r.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-medium text-slate-900">{r.userName}</td>
                    <td className="px-6 py-4 text-slate-600">{typeLabel[r.type]}</td>
                    <td className="px-6 py-4 text-slate-600">{r.title}</td>
                    <td className="px-6 py-4 text-slate-500">{r.date}</td>
                    <td className="px-6 py-4">
                      <select
                        value={r.status}
                        onChange={(e) =>
                          updateRequestStatus(r.id, e.target.value as RequestStatus)
                        }
                        className={`rounded-full border-0 px-3 py-1 text-xs font-bold ${s.cls}`}
                      >
                        <option value="pending">در انتظار</option>
                        <option value="in_progress">در حال انجام</option>
                        <option value="done">تکمیل شده</option>
                      </select>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}