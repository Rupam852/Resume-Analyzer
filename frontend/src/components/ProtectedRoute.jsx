import React, { useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';
import { DashboardSkeleton } from './Skeletons.jsx';

const ProtectedRoute = ({ children }) => {
  const { user, loading, navigate } = useContext(AuthContext);

  useEffect(() => {
    if (!loading && !user) {
      navigate('login');
    }
  }, [user, loading, navigate]);

  if (loading) {
    return <DashboardSkeleton />;
  }

  if (!user) {
    return null;
  }

  return children;
};

export default ProtectedRoute;
