export interface DashboardRequest {
  id: number
  title: string
  type: 'consultation' | 'petition'
  status: 'pending' | 'in_progress' | 'done'
  date: string
}

export interface DashboardPayment {
  id: number
  title: string
  amount: number
  status: 'paid' | 'unpaid'
  date: string
}

export interface DashboardFile {
  id: number
  name: string
  size: string
  date: string
}

export const dashboardRequests: DashboardRequest[] = [
  {
    id: 1,
    title: 'مشاوره حضوری — دعاوی ملکی',
    type: 'consultation',
    status: 'in_progress',
    date: '۱۴۰۳/۰۹/۲۰',
  },
  {
    id: 2,
    title: 'تنظیم لایحه دفاعیه — پرونده کیفری',
    type: 'petition',
    status: 'pending',
    date: '۱۴۰۳/۰۹/۱۸',
  },
  {
    id: 3,
    title: 'تنظیم دادخواست حقوقی',
    type: 'petition',
    status: 'done',
    date: '۱۴۰۳/۰۹/۱۰',
  },
]

export const dashboardPayments: DashboardPayment[] = [
  {
    id: 1,
    title: 'هزینه مشاوره حضوری',
    amount: 500000,
    status: 'paid',
    date: '۱۴۰۳/۰۹/۲۰',
  },
  {
    id: 2,
    title: 'هزینه تنظیم لایحه دفاعیه',
    amount: 2000000,
    status: 'unpaid',
    date: '۱۴۰۳/۰۹/۱۸',
  },
  {
    id: 3,
    title: 'هزینه تنظیم دادخواست',
    amount: 1500000,
    status: 'paid',
    date: '۱۴۰۳/۰۹/۱۰',
  },
]

export const dashboardFiles: DashboardFile[] = [
  { id: 1, name: 'سند مالکیت.pdf', size: '۲.۴ مگابایت', date: '۱۴۰۳/۰۹/۲۰' },
  { id: 2, name: 'قرارداد اجاره.pdf', size: '۱.۱ مگابایت', date: '۱۴۰۳/۰۹/۱۸' },
  { id: 3, name: 'مدارک هویتی.jpg', size: '۸۵۰ کیلوبایت', date: '۱۴۰۳/۰۹/۱۰' },
]