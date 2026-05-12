import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './stores/authStore';
import LoginPage from './pages/login';
import HomePage from './pages/home';
import AnalysisPage from './pages/analysis';
import QuizPage from './pages/quiz';
import RadarPage from './pages/radar';
import UserPage from './pages/user';
import PosterPage from './pages/poster';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isLoggedIn = useAuthStore((s) => s.isLoggedIn);
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/analysis" element={<ProtectedRoute><AnalysisPage /></ProtectedRoute>} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/radar" element={<RadarPage />} />
        <Route path="/user" element={<UserPage />} />
        <Route path="/poster" element={<PosterPage />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
