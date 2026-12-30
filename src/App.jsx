import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './context/ThemeContext';
import { RoleProvider } from './context/RoleContext';
import LandingPage from './pages/landing/LandingPage';
import LoginPage from './pages/auth/LoginPage';
import DashboardLayout from './components/layout/DashboardLayout';
import Overview from './pages/dashboard/Overview';
import RiskHeatmap from './pages/dashboard/RiskHeatmap';
import Roads from './pages/dashboard/Roads';
import WaterSystems from './pages/dashboard/WaterSystems';
import AIAnalysis from './pages/dashboard/AIAnalysis';
import Alerts from './pages/dashboard/Alerts';
import Reports from './pages/dashboard/Reports';
import Settings from './pages/dashboard/Settings';
import Profile from './pages/dashboard/Profile';

export default function App() {
  return (
    <ThemeProvider>
      <RoleProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<Navigate to="overview" replace />} />
              <Route path="overview" element={<Overview />} />
              <Route path="heatmap" element={<RiskHeatmap />} />
              <Route path="roads" element={<Roads />} />
              <Route path="water" element={<WaterSystems />} />
              <Route path="ai-analysis" element={<AIAnalysis />} />
              <Route path="alerts" element={<Alerts />} />
              <Route path="reports" element={<Reports />} />
              <Route path="settings" element={<Settings />} />
              <Route path="profile" element={<Profile />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
        <Toaster position="bottom-right" />
      </RoleProvider>
    </ThemeProvider>
  );
}
