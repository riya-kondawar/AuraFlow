// src/App.jsx
import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import LoadingSpinner from './components/common/LoadingSpinner';
import './styles/global.css';

// Lazy load pages for better performance
const HomePage = lazy(() => import('./pages/HomePage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const AnalysisPage = lazy(() => import('./pages/AnalysisPage'));
const HistoryPage = lazy(() => import('./pages/HistoryPage'));
const AuthPage = lazy(() => import('./pages/AuthPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function App() {
  const { currentUser, logout } = useAuth();

  return (
    <div className="app">
      {/* Navbar always visible */}
      <Navbar currentUser={currentUser} onLogout={logout} />

      <main className="main-content">
        <Suspense fallback={<LoadingSpinner fullPage />}>
          <Routes>
            {/* Public */}
            <Route path="/" element={<HomePage />} />

            {/* Protected */}
            <Route
              path="/dashboard"
              element={currentUser ? <DashboardPage /> : <Navigate to="/auth" replace />}
            />
            <Route
              path="/analyze"
              element={currentUser ? <AnalysisPage /> : <Navigate to="/auth" replace />}
            />
            <Route
              path="/history"
              element={currentUser ? <HistoryPage /> : <Navigate to="/auth" replace />}
            />

            {/* Auth */}
            <Route
              path="/auth"
              element={!currentUser ? <AuthPage /> : <Navigate to="/dashboard" replace />}
            />

            {/* Catch-all */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      {/* Footer always visible */}
      <Footer />
    </div>
  );
}

export default App;
