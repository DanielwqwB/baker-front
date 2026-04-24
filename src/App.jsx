import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AuthLayout from './pages/auth/AuthLayout';
import LoginPage from './pages/auth/LoginPage';
import SignupPage from './pages/auth/SignupPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Route>

        {/* Placeholder dashboard — replace with your actual dashboard */}
        <Route path="/dashboard" element={
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', fontFamily: 'inherit' }}>
            <div style={{ textAlign: 'center' }}>
              <h1 style={{ fontSize: 32, fontWeight: 700, color: 'var(--brand)' }}>🎉 Welcome to Baker LMS!</h1>
              <p style={{ color: 'var(--text-muted)', marginTop: 12 }}>You're logged in. Replace this with your dashboard.</p>
            </div>
          </div>
        } />
      </Routes>
    </BrowserRouter>
  );
}
