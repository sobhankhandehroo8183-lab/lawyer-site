export interface AdminUser {
  id: number
  name: string
  phone: string
  role: 'user' | 'admin'
  joined: string
  status: 'active' | 'inactive'
}

export interface AdminRequest {
  id: number
  user: string
  type: 'consultation' | 'petition'
  title: string
  status: 'pending' | 'in_progress' | 'done'
  date: string
}

export interface AdminPayment {
  id: number
  user: string
  title: string
  amount: number
  status: 'paid' | 'unpaid'
  date: string
}

export const adminUsers: AdminUser[] = [
  { id: 1, name: 'علی رضایی', phone: '۰۹۱۲۳۴۵۶۷۸۹', role: 'user', joined: '۱۴۰۳/۰۹/۰۱', status: 'active' },
  { id: 2, name: 'مریم احمدی', phone: '۰۹۱۲۳۴۵۶۷۹۰', role: 'user', joined: '۱۴۰۳/۰۸/۲۵', status: 'active' },
  { id: 3, name: 'رضا کریمی', phone: '۰۹۱۲۳۴۵۶۷۹۱', role: 'admin', joined: '۱۴۰۳/۰۷/۱۰', status: 'active' },
  { id: 4, name: 'سارا محمدی', phone: '۰۹۱۲۳۴۵۶۷۹۲', role: 'user', joined: '۱۴۰۳/۰۶/۱۵', status: 'inactive' },
]

export const adminRequests: AdminRequest[] = [
  { id: 1, user: 'علی رضایی', type: 'consultation', title: 'مشاوره حضوری — دعاوی ملکی', status: 'in_progress', date: '۱۴۰۳/۰۹/۲۰' },
  { id: 2, user: 'مریم احمدی', type: 'petition', title: 'تنظیم لایحه دفاعیه', status: 'pending', date: '۱۴۰۳/۰۹/۱۸' },
  { id: 3, user: 'رضا کریمی', type: 'petition', title: 'تنظیم دادخواست حقوقی', status: 'done', date: '۱۴۰۳/۰۹/۱۰' },
  { id: 4, user: 'سارا محمدی', type: 'consultation', title: 'مشاوره حضوری — حقوق خانواده', status: 'pending', date: '۱۴۰۳/۰۹/۰۵' },
]

export const adminPayments: AdminPayment[] = [
  { id: 1, user: 'علی رضایی', title: 'هزینه مشاوره حضوری', amount: 500000, status: 'paid', date: '۱۴۰۳/۰۹/۲۰' },
  { id: 2, user: 'مریم احمدی', title: 'هزینه تنظیم لایحه', amount: 2000000, status: 'unpaid', date: '۱۴۰۳/۰۹/۱۸' },
  { id: 3, user: 'رضا کریمی', title: 'هزینه تنظیم دادخواست', amount: 1500000, status: 'paid', date: '۱۴۰۳/۰۹/۱۰' },
]