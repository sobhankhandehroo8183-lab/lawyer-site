import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

export type RequestType = 'consultation' | 'petition' | 'poa'
export type RequestStatus = 'pending' | 'in_progress' | 'done'

export interface AppRequest {
  id: string
  userPhone: string
  userName: string
  type: RequestType
  title: string
  description: string
  status: RequestStatus
  price: number
  paid: boolean
  files: { name: string; size: number }[]
  date: string
}

export interface AppPayment {
  id: string
  userPhone: string
  userName: string
  requestId: string | null
  title: string
  amount: number
  status: 'paid' | 'unpaid'
  method: string
  date: string
}

interface AppStoreValue {
  requests: AppRequest[]
  payments: AppPayment[]
  addRequest: (r: Omit<AppRequest, 'id' | 'date' | 'status' | 'paid'>) => AppRequest
  addPayment: (p: Omit<AppPayment, 'id' | 'date'>) => AppPayment
  updateRequestStatus: (id: string, status: RequestStatus) => void
  markPaymentPaid: (id: string) => void
  deleteArticle?: never
}

const STORAGE_KEY = 'lawyer-app-store'

const AppStoreContext = createContext<AppStoreValue | undefined>(undefined)

function loadInitial(): { requests: AppRequest[]; payments: AppPayment[] } {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (raw) {
    try {
      return JSON.parse(raw)
    } catch {
      // ignore
    }
  }
  return {
    requests: [
      {
        id: 'r-seed-1',
        userPhone: '09120000000',
        userName: 'کاربر نمونه',
        type: 'consultation',
        title: 'مشاوره حضوری — دعاوی ملکی',
        description: 'نمونه درخواست مشاوره',
        status: 'in_progress',
        price: 800000,
        paid: true,
        files: [],
        date: '۱۴۰۳/۰۹/۲۰',
      },
      {
        id: 'r-seed-2',
        userPhone: '09120000000',
        userName: 'کاربر نمونه',
        type: 'petition',
        title: 'تنظیم لایحه دفاعیه — پرونده کیفری',
        description: 'نمونه درخواست لایحه',
        status: 'pending',
        price: 2000000,
        paid: false,
        files: [],
        date: '۱۴۰۳/۰۹/۱۸',
      },
    ],
    payments: [
      {
        id: 'p-seed-1',
        userPhone: '09120000000',
        userName: 'کاربر نمونه',
        requestId: 'r-seed-1',
        title: 'هزینه مشاوره حضوری',
        amount: 800000,
        status: 'paid',
        method: 'درگاه پرداخت',
        date: '۱۴۰۳/۰۹/۲۰',
      },
      {
        id: 'p-seed-2',
        userPhone: '09120000000',
        userName: 'کاربر نمونه',
        requestId: 'r-seed-2',
        title: 'هزینه تنظیم لایحه دفاعیه',
        amount: 2000000,
        status: 'unpaid',
        method: '—',
        date: '۱۴۰۳/۰۹/۱۸',
      },
    ],
  }
}

function nowFa(): string {
  const d = new Date()
  const fa = new Intl.DateTimeFormat('fa-IR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(d)
  return fa
}

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [requests, setRequests] = useState<AppRequest[]>([])
  const [payments, setPayments] = useState<AppPayment[]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const initial = loadInitial()
    setRequests(initial.requests)
    setPayments(initial.payments)
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ requests, payments }))
  }, [requests, payments, loaded])

  const addRequest: AppStoreValue['addRequest'] = (r) => {
    const newReq: AppRequest = {
      ...r,
      id: `r-${Date.now()}`,
      status: 'pending',
      paid: false,
      date: nowFa(),
    }
    setRequests((prev) => [newReq, ...prev])
    return newReq
  }

  const addPayment: AppStoreValue['addPayment'] = (p) => {
    const newPay: AppPayment = {
      ...p,
      id: `p-${Date.now()}`,
      date: nowFa(),
    }
    setPayments((prev) => [newPay, ...prev])
    return newPay
  }

  const updateRequestStatus = (id: string, status: RequestStatus) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r)),
    )
  }

  const markPaymentPaid = (id: string) => {
    setPayments((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: 'paid' } : p)),
    )
    // درخواست مرتبط را paid کن
    setPayments((current) => {
      const target = current.find((p) => p.id === id)
      if (target?.requestId) {
        setRequests((prev) =>
          prev.map((r) =>
            r.id === target.requestId ? { ...r, paid: true } : r,
          ),
        )
      }
      return current
    })
  }

  return (
    <AppStoreContext.Provider
      value={{
        requests,
        payments,
        addRequest,
        addPayment,
        updateRequestStatus,
        markPaymentPaid,
      }}
    >
      {children}
    </AppStoreContext.Provider>
  )
}

export function useAppStore() {
  const ctx = useContext(AppStoreContext)
  if (!ctx) throw new Error('useAppStore must be used within AppStoreProvider')
  return ctx
}