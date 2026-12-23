import React, { useContext, Suspense, lazy } from 'react';
import { AuthProvider, AuthContext } from './context/AuthContext.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import LandingPage from './pages/LandingPage.jsx';
import { DashboardSkeleton, ResultsSkeleton } from './components/Skeletons.jsx';

const Login = lazy(() => import('./pages/Login.jsx'));
const Dashboard = lazy(() => import('./pages/Dashboard.jsx'));
const ResultsView = lazy(() => import('./pages/ResultsView.jsx'));
const TermsPage = lazy(() => import('./pages/TermsPage.jsx'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage.jsx'));
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'));

function MainLayout() {
  const { screen, loading, token } = useContext(AuthContext);
  const showFooter = !(loading && token) && screen === 'landing';

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="flex-grow flex flex-col">
        {loading && token ? (
          <DashboardSkeleton />
        ) : (
          <Suspense fallback={screen === 'results' ? <ResultsSkeleton /> : <DashboardSkeleton />}>
            {screen === 'landing' && <LandingPage />}
            {(screen === 'login' || screen === 'register') && <Login />}
            {screen === 'terms' && <TermsPage />}
            {screen === 'privacy' && <PrivacyPage />}
            {screen === 'contact' && <ContactPage />}
            {screen === 'dashboard' && (
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            )}
            {screen === 'results' && (
              <ProtectedRoute>
                <ResultsView />
              </ProtectedRoute>
            )}
          </Suspense>
        )}
      </div>
      {showFooter && <Footer />}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <MainLayout />
    </AuthProvider>
  );
}

export default App;
