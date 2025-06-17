import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DashboardRouter from './pages/Dashboard/DashboardRouter';
import OnboardingRouter from './pages/Onboarding/Onboarding';
import Login from './pages/Login/Login'; // ✅ IMPORTADO

function App() {
  const token = localStorage.getItem('authToken');
  const onboardingCompletado = localStorage.getItem('onboardingCompletado') === 'true';

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            token && onboardingCompletado
              ? <Navigate to="/home" />
              : <Navigate to="/pantalla1" />
          }
        />

        {/* Login */}
        <Route path="/login" element={<Login />} /> {/* ✅ SUMADO */}

        {/* Onboarding */}
        <Route path="/pantalla1/*" element={<OnboardingRouter />} />

        {/* Dashboard */}
        <Route path="/*" element={<DashboardRouter />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
