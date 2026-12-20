import { useAppStore } from '@/store/AppStore'

export default function AdminPayments() {
  const { payments } = useAppStore()

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-900">مدیریت پرداخت‌ها</h3>
        <p className="mt-1 text-sm text-slate-500">وضعیت تراکنش‌های کاربران</p>
      </div>

      {payments.length === 0 ? (
        <p className="p-6 text-sm text-slate-500">پرداختی ثبت نشده است.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-right text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-6 py-3 font-medium">کاربر</th>
                <th className="px-6 py-3 font-medium">عنوان</th>
                <th className="px-6 py-3 font-medium">مبلغ</th>
                <th className="px-6 py-3 font-medium">وضعیت</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {payments.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-900">{p.userName}</td>
                  <td className="px-6 py-4 text-slate-600">{p.title}</td>
                  <td className="px-6 py-4 font-semibold text-slate-900">
                    {p.amount.toLocaleString('fa-IR')} تومان
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        p.status === 'paid'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {p.status === 'paid' ? 'پرداخت شده' : 'پرداخت نشده'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}