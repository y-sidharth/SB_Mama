import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google'
import { AuthProvider } from './context/AuthContext'
import { StudyProvider } from './context/StudyContext'
import { FinanceProvider } from './context/FinanceContext'
import { BreakFreeProvider } from './context/BreakFreeContext'
import { CareerProvider } from './context/CareerContext'
import AppLayout from './components/AppLayout'
import ProtectedRoute from './components/ProtectedRoute'
import LoginPage from './screens/LoginPage'
import StressHome from './screens/stress/StressHome'
import StressBreathe from './screens/stress/StressBreathe'
import StudyHome from './screens/StudyHome'
import WelcomePage from './screens/WelcomePage'
import StudySession from './screens/StudySession'
import FinancialMama from './screens/FinancialMama'
import BreakFreeMama from './screens/BreakFreeMama'
import CareerMama from './screens/CareerMama'

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || ''

function dismissBootLoader() {
  const el = document.getElementById('boot-loader')
  if (!el || el.classList.contains('boot-loader--hide')) return
  el.classList.add('boot-loader--hide')
  el.setAttribute('aria-busy', 'false')
}

export default function App() {
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(dismissBootLoader)
    })
    return () => cancelAnimationFrame(id)
  }, [])
  const app = (
    <AuthProvider>
      <StudyProvider>
        <FinanceProvider>
          <BreakFreeProvider>
            <CareerProvider>
              <BrowserRouter>
                <Routes>
                  <Route path="/login" element={<LoginPage />} />

                  <Route element={<ProtectedRoute />}>
                    <Route element={<AppLayout />}>
                      <Route index element={<Navigate to="/career" replace />} />
                      <Route path="career" element={<CareerMama />} />
                      <Route path="stress" element={<StressHome />} />
                      <Route path="stress/breathe" element={<StressBreathe />} />
                      <Route path="study" element={<StudyHome />} />
                      <Route path="welcome" element={<WelcomePage />} />
                      <Route path="study/session" element={<StudySession />} />
                      <Route path="break-free" element={<BreakFreeMama />} />
                      <Route path="financial" element={<FinancialMama />} />
                      <Route path="finance" element={<Navigate to="/financial" replace />} />
                      <Route path="stress-buster" element={<Navigate to="/stress" replace />} />
                      <Route path="*" element={<Navigate to="/career" replace />} />
                    </Route>
                  </Route>
                </Routes>
              </BrowserRouter>
            </CareerProvider>
          </BreakFreeProvider>
        </FinanceProvider>
      </StudyProvider>
    </AuthProvider>
  )

  if (GOOGLE_CLIENT_ID) {
    return <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>{app}</GoogleOAuthProvider>
  }

  return app
}
