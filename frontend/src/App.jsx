import React, { useContext } from 'react';
import { AuthProvider, AuthContext } from './context/AuthContext.jsx';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import LandingPage from './pages/LandingPage.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ResultsView from './pages/ResultsView.jsx';

function MainLayout() {
  const { screen, loading, token } = useContext(AuthContext);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="flex-grow flex flex-col">
        {loading && token ? (
          <div className="flex-grow flex items-center justify-center bg-background text-foreground">
            <div className="flex flex-col items-center gap-4">
              <div className="h-9 w-9 animate-spin rounded-full border-3 border-primary border-t-transparent" />
              <p className="text-xs font-medium text-zinc-400">Restoring your session...</p>
            </div>
          </div>
        ) : (
          <>
            {screen === 'landing' && <LandingPage />}
            {screen === 'login' && <Login />}
            {screen === 'register' && <Register />}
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
          </>
        )}
      </div>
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
