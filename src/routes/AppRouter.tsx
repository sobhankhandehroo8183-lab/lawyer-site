import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { PATHS } from './paths'
import Layout from '@/components/layout/Layout'
import ProtectedRoute from '@/components/routes/ProtectedRoute'
import ScrollToTop from '@/components/routes/ScrollToTop'
import HomePage from '@/pages/HomePage'
import AboutPage from '@/pages/AboutPage'
import ConsultationPage from '@/pages/ConsultationPage'
import PetitionPage from '@/pages/PetitionPage'
import PowerOfAttorneyPage from '@/pages/PowerOfAttorneyPage'
import ArticlesPage from '@/pages/ArticlesPage'
import ArticleDetailPage from '@/pages/ArticleDetailPage'
import AuthPage from '@/pages/AuthPage'
import DashboardPage from '@/pages/DashboardPage'
import CheckoutPage from '@/pages/CheckoutPage'
import PaymentSuccessPage from '@/pages/PaymentSuccessPage'
import AdminPage from '@/pages/AdminPage'
import NotFoundPage from '@/pages/NotFoundPage'

export default function AppRouter() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path={PATHS.HOME} element={<HomePage />} />
          <Route path={PATHS.ABOUT} element={<AboutPage />} />
          <Route path={PATHS.CONSULTATION} element={<ConsultationPage />} />
          <Route path={PATHS.PETITION} element={<PetitionPage />} />
          <Route path={PATHS.POWER_OF_ATTORNEY} element={<PowerOfAttorneyPage />} />
          <Route path={PATHS.ARTICLES} element={<ArticlesPage />} />
          <Route path={PATHS.ARTICLE_DETAIL} element={<ArticleDetailPage />} />
          <Route path={PATHS.AUTH} element={<AuthPage />} />

          <Route
            path={PATHS.DASHBOARD}
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />

          <Route
            path={PATHS.CHECKOUT}
            element={
              <ProtectedRoute>
                <CheckoutPage />
              </ProtectedRoute>
            }
          />

          <Route
            path={`${PATHS.CHECKOUT}/success`}
            element={
              <ProtectedRoute>
                <PaymentSuccessPage />
              </ProtectedRoute>
            }
          />

          <Route
            path={PATHS.ADMIN}
            element={
              <ProtectedRoute role="admin">
                <AdminPage />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}