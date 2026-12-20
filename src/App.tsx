import AppRouter from '@/routes/AppRouter'
import { AuthProvider } from '@/context/AuthContext'
import { AppStoreProvider } from '@/store/AppStore'

export default function App() {
  return (
    <AuthProvider>
      <AppStoreProvider>
        <AppRouter />
      </AppStoreProvider>
    </AuthProvider>
  )
}