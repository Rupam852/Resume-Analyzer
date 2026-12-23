import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';
import { FileCheck2, ShieldCheck } from 'lucide-react';

const Login = () => {
  const { API_URL, navigate } = useContext(AuthContext);
  const [signingIn, setSigningIn] = useState(false);

  const handleGoogleLogin = () => {
    setSigningIn(true);
    window.location.href = `${API_URL}/api/auth/google`;
  };

  return (
    <div className="flex-grow bg-background flex items-center justify-center px-4 py-8 sm:py-12 relative overflow-hidden">
      <div className="heroui-ambient" />

      <div className="heroui-card max-w-md w-full p-6 sm:p-8 relative z-10 text-center space-y-6">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 rounded-2xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary mb-4">
            <FileCheck2 className="w-6 h-6" />
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            Sign in to ResumeAnalyzer<span className="text-primary">.AI</span>
          </h1>
          <p className="text-muted text-sm mt-1.5 max-w-xs">
            Continue with your verified Google account to analyze resumes and view your scan history.
          </p>
        </div>

        <button
          type="button"
          disabled={signingIn}
          onClick={handleGoogleLogin}
          className="w-full py-3 px-4 rounded-xl border border-divider bg-content2/60 hover:bg-content2 text-foreground text-sm font-semibold transition-all flex items-center justify-center gap-3 cursor-pointer active:scale-[0.98] disabled:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {signingIn ? (
            <span className="w-5 h-5 rounded-full border-2 border-primary border-t-transparent animate-spin shrink-0" />
          ) : (
            <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
          )}
          <span>{signingIn ? 'Redirecting to Google...' : 'Continue with Google'}</span>
        </button>

        <div className="pt-4 border-t border-divider flex items-center justify-center gap-2 text-xs text-muted">
          <ShieldCheck className="w-4 h-4 text-success shrink-0" />
          <span>New accounts are created automatically on first sign-in.</span>
        </div>

        <p className="text-xs text-muted">
          By continuing, you agree to our{' '}
          <button
            type="button"
            onClick={() => navigate('terms')}
            className="text-primary hover:underline cursor-pointer"
          >
            Terms
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => navigate('privacy')}
            className="text-primary hover:underline cursor-pointer"
          >
            Privacy Policy
          </button>
          .
        </p>
      </div>
    </div>
  );
};

export default Login;
