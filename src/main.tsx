import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '@swastik/core/context/AuthContext';
import OnboardingPage from '@swastik/core/pages/public/OnboardingPage';
import UnifiedLoginPage from '@swastik/core/pages/auth/UnifiedLoginPage';
import SignupPage from '@swastik/core/pages/auth/SignupPage';
import VerifyOtpPage from '@swastik/core/pages/auth/VerifyOtpPage';

createRoot(document.getElementById('root')!).render(
  <AuthProvider>
    <BrowserRouter basename="/">
      <Routes>
        <Route path="/" element={<Navigate to="/onboard" replace />} />
        <Route path="/onboard" element={<OnboardingPage />} />
        <Route path="/create" element={<Navigate to="/onboard" replace />} />
        <Route path="/login" element={<UnifiedLoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/verify-otp" element={<VerifyOtpPage />} />
        <Route path="*" element={<Navigate to="/onboard" replace />} />
      </Routes>
    </BrowserRouter>
  </AuthProvider>,
);
