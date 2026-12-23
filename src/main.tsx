import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '@swastik/core/context/AuthContext';
import OnboardingPage from '@swastik/core/pages/public/OnboardingPage';

createRoot(document.getElementById('root')!).render(
  <AuthProvider>
    <BrowserRouter basename="/">
      <Routes>
        <Route path="/" element={<Navigate to="/onboard" replace />} />
        <Route path="/onboard" element={<OnboardingPage />} />
        <Route path="/create" element={<Navigate to="/onboard" replace />} />
        <Route path="*" element={<Navigate to="/onboard" replace />} />
      </Routes>
    </BrowserRouter>
  </AuthProvider>,
);
