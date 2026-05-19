import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Shell from './components/Shell';
import Login from './pages/Login';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import Obligaciones from './pages/Obligaciones';
import ObligacionDetalle from './pages/ObligacionDetalle';
import Calendario from './pages/Calendario';
import Documentos from './pages/Documentos';
import DocumentoDetalle from './pages/DocumentoDetalle';
import Alertas from './pages/Alertas';
import AlertaDetalle from './pages/AlertaDetalle';
import Perfil from './pages/Perfil';
import Ayuda from './pages/Ayuda';
import Auditoria from './pages/Auditoria';
import RegistroManual from './pages/RegistroManual';
import BaseDatos from './pages/BaseDatos';
import IoTMonitor from './pages/IoTMonitor';

export default function App() {
  const [auth, setAuth] = useState(() => localStorage.getItem('fa_auth') === '1');
  const [onboarded, setOnboarded] = useState(() => localStorage.getItem('fa_onboarded') === '1');

  const login = () => {
    localStorage.setItem('fa_auth', '1');
    setAuth(true);
  };

  const completeOnboarding = () => {
    localStorage.setItem('fa_onboarded', '1');
    setOnboarded(true);
  };

  const logout = () => {
    localStorage.removeItem('fa_auth');
    localStorage.removeItem('fa_onboarded');
    setAuth(false);
    setOnboarded(false);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={auth ? <Navigate to="/dashboard" replace /> : <Login onLogin={login} />}
        />
        <Route
          path="/onboarding"
          element={
            !auth ? <Navigate to="/login" replace />
            : onboarded ? <Navigate to="/dashboard" replace />
            : <Onboarding onComplete={completeOnboarding} />
          }
        />
        <Route
          path="/*"
          element={
            !auth ? <Navigate to="/login" replace />
            : !onboarded ? <Navigate to="/onboarding" replace />
            : (
              <Shell onLogout={logout}>
                <Routes>
                  <Route path="/dashboard"         element={<Dashboard />} />
                  <Route path="/obligaciones"      element={<Obligaciones />} />
                  <Route path="/obligaciones/:id"  element={<ObligacionDetalle />} />
                  <Route path="/calendario"        element={<Calendario />} />
                  <Route path="/documentos"        element={<Documentos />} />
                  <Route path="/documentos/:id"    element={<DocumentoDetalle />} />
                  <Route path="/alertas"           element={<Alertas />} />
                  <Route path="/alertas/:id"       element={<AlertaDetalle />} />
                  <Route path="/perfil"            element={<Perfil />} />
                  <Route path="/ayuda"             element={<Ayuda />} />
                  <Route path="/auditoria"         element={<Auditoria />} />
                  <Route path="/registro"          element={<RegistroManual />} />
                  <Route path="/datos"             element={<BaseDatos />} />
                  <Route path="/iot"               element={<IoTMonitor />} />
                  <Route path="/"                  element={<Navigate to="/dashboard" replace />} />
                  <Route path="*"                  element={<Navigate to="/dashboard" replace />} />
                </Routes>
              </Shell>
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
