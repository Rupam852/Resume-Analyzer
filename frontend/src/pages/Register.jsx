import React, { useState, useContext, useId } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';
import { AlertCircle, UserPlus, User, Mail, Lock, Briefcase, Eye, EyeOff } from 'lucide-react';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [targetJobRole, setTargetJobRole] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const nameId = useId();
  const emailId = useId();
  const roleId = useId();
  const passwordId = useId();

  const { register, API_URL, navigate } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password || !targetJobRole) {
      setError('Please complete all required fields.');
      return;
    }

    setLoading(true);
    const result = await register(name, email, password, targetJobRole);
    setLoading(false);

    if (!result.success) {
      setError(result.error);
    }
  };

  const handleGoogleSignup = () => {
    window.location.href = `${API_URL}/api/auth/google`;
  };

  return (
    <div className="flex-grow bg-background flex items-center justify-center px-4 py-8 sm:py-12 relative overflow-hidden">
      <div className="heroui-ambient" />

      <div className="heroui-card max-w-md w-full p-5 sm:p-8 relative z-10">
        {/* Header */}
        <div className="mb-7 flex flex-col items-center text-center">
          <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary mb-3.5">
            <UserPlus className="w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-foreground">Create your account</h1>
          <p className="text-muted text-sm mt-1">Start evaluating your resume with AI</p>
        </div>

        {/* Server Error Alert */}
        {error && (
          <div
            role="alert"
            className="mb-5 p-3.5 rounded-xl border border-danger/30 bg-danger/10 text-danger text-xs flex items-start gap-2.5"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor={nameId} className="block text-xs font-medium text-subtle mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id={nameId}
                name="name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Mercer"
                disabled={loading}
                className="heroui-input w-full bg-content2/50 border border-divider rounded-xl pl-10 pr-4 py-2.5 text-sm text-foreground placeholder-muted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 disabled:opacity-50"
              />
              <p className="heroui-error-msg items-center gap-1.5 text-danger text-xs mt-1.5">
                Please enter your full name.
              </p>
            </div>
          </div>

          <div>
            <label htmlFor={emailId} className="block text-xs font-medium text-subtle mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id={emailId}
                name="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                disabled={loading}
                className="heroui-input w-full bg-content2/50 border border-divider rounded-xl pl-10 pr-4 py-2.5 text-sm text-foreground placeholder-muted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 disabled:opacity-50"
              />
              <p className="heroui-error-msg items-center gap-1.5 text-danger text-xs mt-1.5">
                Please enter a valid email address.
              </p>
            </div>
          </div>

          <div>
            <label htmlFor={roleId} className="block text-xs font-medium text-subtle mb-1.5">
              Target Job Role
            </label>
            <div className="relative">
              <Briefcase className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id={roleId}
                name="targetJobRole"
                type="text"
                required
                value={targetJobRole}
                onChange={(e) => setTargetJobRole(e.target.value)}
                placeholder="Full-Stack Engineer"
                disabled={loading}
                className="heroui-input w-full bg-content2/50 border border-divider rounded-xl pl-10 pr-4 py-2.5 text-sm text-foreground placeholder-muted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 disabled:opacity-50"
              />
              <p className="heroui-error-msg items-center gap-1.5 text-danger text-xs mt-1.5">
                Please specify your target job role.
              </p>
            </div>
          </div>

          <div>
            <label htmlFor={passwordId} className="block text-xs font-medium text-subtle mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id={passwordId}
                name="password"
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                disabled={loading}
                className="heroui-input w-full bg-content2/50 border border-divider rounded-xl pl-10 pr-11 py-2.5 text-sm text-foreground placeholder-muted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 disabled:opacity-50"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-muted hover:text-foreground transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <p className="heroui-error-msg items-center gap-1.5 text-danger text-xs mt-1.5">
              Password must be at least 6 characters.
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold shadow-sm active:scale-[0.98] transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed mt-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-content1"
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="h-px flex-grow bg-divider" />
          <span className="text-xs text-muted">Or continue with</span>
          <div className="h-px flex-grow bg-divider" />
        </div>

        {/* Google OAuth Button */}
        <button
          type="button"
          onClick={handleGoogleSignup}
          disabled={loading}
          className="w-full py-2.5 px-4 rounded-xl border border-divider bg-content2/50 hover:bg-content2 text-foreground text-sm font-medium transition-all flex items-center justify-center gap-2.5 cursor-pointer active:scale-[0.98] disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          <span>Continue with Google</span>
        </button>

        {/* Footer Switch */}
        <p className="mt-6 pt-5 border-t border-divider text-center text-xs text-muted">
          Already have an account?{' '}
          <button
            type="button"
            onClick={() => navigate('login')}
            className="text-primary font-semibold hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
};

export default Register;
