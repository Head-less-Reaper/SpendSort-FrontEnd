import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { ProtectedRoute } from './components/auth/ProtectedRoute.jsx';
import { PublicRoute } from './components/auth/PublicRoute.jsx';
import { Login } from './pages/auth/Login.jsx';
import { Register } from './pages/auth/Register.jsx';
import { ForgotPassword } from './pages/auth/ForgotPassword.jsx';
import { ResetPassword } from './pages/auth/ResetPassword.jsx';
import { VerifyEmail } from './pages/auth/VerifyEmail.jsx';
import { LandingPage } from './pages/landing/LandingPage.jsx';
import { AppLayout } from './components/layout/AppLayout.jsx';
import { Expenses } from './pages/expenses/Expenses.jsx';
import { Income } from './pages/income/Income.jsx';
import { Categories } from './pages/categories/Categories.jsx';
import { Budgets } from './pages/budgets/Budgets.jsx';
import { Analytics } from './pages/analytics/Analytics.jsx';
import { Settings } from './pages/settings/Settings.jsx';
import { ToastProvider } from './context/ToastContext.jsx';
import { ErrorBoundary } from './components/common/ErrorBoundary.jsx';

// Loaded on demand, so landing page visitors don't download the chart library
const Dashboard = lazy(() => import('./pages/dashboard/Dashboard.jsx'));
// Also on demand: it is the only page that uses framer-motion
const MonthlyReceipt = lazy(() => import('./pages/receipt/MonthlyReceipt.jsx'));


export function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <ToastProvider>
            <Routes>
              {/* Public Landing Page (accessible by everyone) */}
              <Route path="/" element={<LandingPage />} />

              {/* Public Auth Routes */}
              <Route
                path="/login"
                element={
                  <PublicRoute>
                    <Login />
                  </PublicRoute>
                }
              />
              <Route
                path="/register"
                element={
                  <PublicRoute>
                    <Register />
                  </PublicRoute>
                }
              />

              <Route
                path="/forgot-password"
                element={
                  <PublicRoute>
                    <ForgotPassword />
                  </PublicRoute>
                }
              />

              {/* Opened from emails, so they must also work while signed in */}
              <Route path="/reset-password/:token" element={<ResetPassword />} />
              <Route path="/verify-email/:token" element={<VerifyEmail />} />

              {/* Protected Application Routes */}
              <Route
                path="/app"
                element={
                  <ProtectedRoute>
                    <AppLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Suspense fallback={null}><Dashboard /></Suspense>} />
                <Route path="expenses" element={<Expenses />} />
                <Route path="income" element={<Income />} />
                <Route path="receipt" element={<Suspense fallback={null}><MonthlyReceipt /></Suspense>} />
                <Route path="categories" element={<Categories />} />
                <Route path="budgets" element={<Budgets />} />
                <Route path="analytics" element={<Analytics />} />
                <Route path="settings" element={<Settings />} />
              </Route>

              {/* 404 Catch-All — redirect to landing */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </ToastProvider>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;

