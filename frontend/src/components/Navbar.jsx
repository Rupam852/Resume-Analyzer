import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';
import { LogOut, FileCheck2, LayoutDashboard, Sun, Moon } from 'lucide-react';

const getSystemScheme = () =>
  window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

const getRenderedScheme = () => {
  try {
    const saved = localStorage.getItem('color-scheme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage access errors
  }
  return getSystemScheme();
};

const Navbar = () => {
  const { user, logout, navigate, screen, API_URL } = useContext(AuthContext);
  const [renderedScheme, setRenderedScheme] = useState(getRenderedScheme);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);
  const [signingIn, setSigningIn] = useState(false);

  useEffect(() => {
    if (!showLogoutModal) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && !loggingOut) {
        setShowLogoutModal(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showLogoutModal, loggingOut]);

  const confirmLogout = () => {
    setLoggingOut(true);
    setTimeout(() => {
      setFadingOut(true);
      setTimeout(() => {
        logout();
        setFadingOut(false);
        setLoggingOut(false);
        setShowLogoutModal(false);
      }, 220);
    }, 450);
  };

  useEffect(() => {
    const syncScheme = () => setRenderedScheme(getRenderedScheme());

    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener('change', syncScheme);
    window.addEventListener('storage', syncScheme);

    return () => {
      mq.removeEventListener('change', syncScheme);
      window.removeEventListener('storage', syncScheme);
    };
  }, []);

  const toggleColorScheme = () => {
    const target = renderedScheme === 'dark' ? 'light' : 'dark';
    const system = getSystemScheme();
    const meta = document.querySelector('meta[name="color-scheme"]');

    try {
      if (target !== system) {
        localStorage.setItem('color-scheme', target);
        if (meta) meta.content = target;
      } else {
        localStorage.removeItem('color-scheme');
        if (meta) meta.content = 'light dark';
      }
    } catch {
      if (meta) meta.content = target;
    }

    setRenderedScheme(target);
  };

  const isWorkspace = screen === 'dashboard' || screen === 'results';

  return (
    <>
    <header
      className={
        isWorkspace
          ? 'sticky top-0 z-40 w-full bg-content1/85 backdrop-blur-lg backdrop-saturate-150 border-b border-divider'
          : 'sticky top-3 z-40 w-full px-4 sm:px-6 lg:px-8 pointer-events-none'
      }
    >
      <nav
        aria-label="Primary navigation"
        className={
          isWorkspace
            ? 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4'
            : 'pointer-events-auto max-w-7xl mx-auto px-4 sm:px-5 h-15 rounded-2xl border border-divider bg-content1/80 backdrop-blur-lg backdrop-saturate-150 shadow-sm flex items-center justify-between gap-4'
        }
      >
        {/* Brand */}
        <button
          type="button"
          onClick={() => navigate('landing')}
          className="flex items-center gap-2 sm:gap-2.5 group cursor-pointer rounded-xl min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-200">
            <FileCheck2 className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <span className="text-sm min-[400px]:text-base sm:text-lg font-bold tracking-tight text-foreground truncate">
            Resunex<span className="text-primary">.AI</span>
          </span>
        </button>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          {/* GitHub Profile Link */}
          <a
            href={import.meta.env.VITE_GITHUB_PROFILE_URL || 'https://github.com/Rupam852'}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            title="GitHub Profile"
            className="p-2 rounded-xl bg-content1 hover:bg-content2 border border-divider text-subtle hover:text-foreground transition-all duration-150 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
          </a>

          {/* Adaptive Light / Dark Mode Toggle */}
          <button
            type="button"
            onClick={toggleColorScheme}
            aria-label={renderedScheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={renderedScheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 rounded-xl bg-content1 hover:bg-content2 border border-divider text-subtle hover:text-foreground transition-all duration-150 active:scale-[0.96] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {renderedScheme === 'dark' ? (
              <Sun className="w-4 h-4 text-warning" />
            ) : (
              <Moon className="w-4 h-4 text-primary" />
            )}
          </button>

          {user ? (
            <>
              {screen !== 'dashboard' && (
                <button
                  type="button"
                  onClick={() => navigate('dashboard')}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium text-subtle hover:text-foreground hover:bg-content2/70 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </button>
              )}

              <button
                type="button"
                onClick={() => navigate('dashboard')}
                className="flex items-center gap-2.5 pl-1.5 pr-3 py-1.5 rounded-full bg-content1 border border-divider hover:border-content4 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                title="Open Dashboard"
              >
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    referrerPolicy="no-referrer"
                    className="w-7 h-7 rounded-full object-cover ring-2 ring-primary/40"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center font-semibold text-xs ring-2 ring-primary/30">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                )}
                <span className="hidden sm:inline text-xs font-medium text-foreground max-w-[140px] truncate">
                  {user.name}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setShowLogoutModal(true)}
                aria-label="Sign Out"
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-xl bg-danger/15 hover:bg-danger/25 text-danger text-xs font-semibold transition-all duration-150 active:scale-[0.97] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden min-[420px]:inline">Sign Out</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              disabled={signingIn}
              onClick={() => {
                setSigningIn(true);
                window.location.href = `${API_URL}/api/auth/google`;
              }}
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm active:scale-[0.97] transition-all duration-150 cursor-pointer disabled:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {signingIn ? (
                <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin shrink-0" />
              ) : (
                <svg className="w-4 h-4 shrink-0 bg-white rounded-full p-0.5" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
              )}
              <span>{signingIn ? 'Redirecting...' : 'Sign In'}</span>
            </button>
          )}
        </div>
      </nav>
    </header>

    {/* Centered Smooth Sign-Out Confirmation Modal */}
    {showLogoutModal && (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="logout-modal-title"
        onClick={() => !loggingOut && setShowLogoutModal(false)}
        className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 transition-opacity duration-200 ${
          fadingOut ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`heroui-card max-w-sm w-full p-6 text-center space-y-5 transition-all duration-200 ${
            fadingOut ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
          }`}
        >
          <div className="w-12 h-12 mx-auto rounded-2xl bg-danger/15 border border-danger/25 flex items-center justify-center text-danger">
            {loggingOut ? (
              <span className="w-5 h-5 rounded-full border-2 border-danger border-t-transparent animate-spin" />
            ) : (
              <LogOut className="w-5 h-5" />
            )}
          </div>

          <div className="space-y-1.5">
            <h2 id="logout-modal-title" className="text-lg font-bold text-foreground">
              {loggingOut ? 'Signing you out...' : 'Sign out of your account?'}
            </h2>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              {loggingOut
                ? 'Clearing your session safely.'
                : 'You will need to sign in again to access your dashboard and scan history.'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              disabled={loggingOut}
              onClick={() => setShowLogoutModal(false)}
              className="py-2.5 px-4 rounded-xl bg-content2 hover:bg-content3 border border-divider text-foreground text-sm font-medium transition-all active:scale-[0.98] cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={loggingOut}
              onClick={confirmLogout}
              className="py-2.5 px-4 rounded-xl bg-danger hover:bg-danger/90 text-danger-foreground text-sm font-semibold transition-all active:scale-[0.98] cursor-pointer disabled:opacity-75 inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger"
            >
              {loggingOut ? 'Signing out...' : 'Sign Out'}
            </button>
          </div>
        </div>
      </div>
    )}
    </>
  );
};

export default Navbar;
