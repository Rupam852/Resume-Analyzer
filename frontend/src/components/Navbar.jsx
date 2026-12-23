import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';
import { LogOut, FileCheck2, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
  const { user, logout, navigate, screen } = useContext(AuthContext);

  return (
    <header className="sticky top-0 z-40 w-full bg-background/70 backdrop-blur-lg backdrop-saturate-150 border-b border-divider">
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4"
      >
        {/* Brand */}
        <button
          type="button"
          onClick={() => navigate('landing')}
          className="flex items-center gap-2.5 group cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <div className="w-9 h-9 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-200">
            <FileCheck2 className="w-5 h-5" />
          </div>
          <span className="text-base sm:text-lg font-bold tracking-tight text-foreground">
            ResumeAnalyzer<span className="text-primary">.AI</span>
          </span>
        </button>

        {/* Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {user ? (
            <>
              {screen !== 'dashboard' && (
                <button
                  type="button"
                  onClick={() => navigate('dashboard')}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium text-zinc-300 hover:text-foreground hover:bg-content2/70 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </button>
              )}

              <button
                type="button"
                onClick={() => navigate('dashboard')}
                className="flex items-center gap-2.5 pl-1.5 pr-3 py-1.5 rounded-full bg-content1 border border-divider hover:border-zinc-600 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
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
                onClick={logout}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-danger/15 hover:bg-danger/25 text-danger text-xs font-semibold transition-all duration-150 active:scale-[0.97] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => navigate('login')}
                className="px-4 py-2 rounded-xl text-sm font-medium text-zinc-300 hover:text-foreground hover:bg-content1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => navigate('register')}
                className="px-4 py-2 rounded-xl text-sm font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_4px_14px_0_rgba(0,111,238,0.39)] active:scale-[0.97] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Get Started
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
