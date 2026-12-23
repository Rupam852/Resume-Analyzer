import React, { useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';

const ProtectedRoute = ({ children }) => {
  const { user, loading, navigate } = useContext(AuthContext);

  useEffect(() => {
    if (!loading && !user) {
      navigate('login');
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center bg-background text-foreground">
        <div className="flex flex-col items-center gap-4">
          <div className="h-9 w-9 animate-spin rounded-full border-3 border-primary border-t-transparent" />
          <p className="text-xs font-medium text-zinc-400">Loading your workspace...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return children;
};

export default ProtectedRoute;
