import { adminUsers } from '@/data/admin'

export default function AdminUsers() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-900">مدیریت کاربران</h3>
        <p className="mt-1 text-sm text-slate-500">فهرست کاربران ثبت‌نام‌شده</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-right text-sm">
          <thead className="bg-slate-50 text-xs text-slate-500">
            <tr>
              <th className="px-6 py-3 font-medium">نام</th>
              <th className="px-6 py-3 font-medium">موبایل</th>
              <th className="px-6 py-3 font-medium">نقش</th>
              <th className="px-6 py-3 font-medium">تاریخ عضویت</th>
              <th className="px-6 py-3 font-medium">وضعیت</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {adminUsers.map((u) => (
              <tr key={u.id} className="hover:bg-slate-50">
                <td className="px-6 py-4 font-medium text-slate-900">{u.name}</td>
                <td className="px-6 py-4 text-slate-600" dir="ltr">{u.phone}</td>
                <td className="px-6 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      u.role === 'admin'
                        ? 'bg-violet-100 text-violet-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {u.role === 'admin' ? 'مدیر' : 'کاربر'}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-500">{u.joined}</td>
                <td className="px-6 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      u.status === 'active'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {u.status === 'active' ? 'فعال' : 'غیرفعال'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}