import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { ReactNode } from 'react';

interface ProtectedRouteProps {
  children: ReactNode;
  condition?: (user: any) => boolean; // Using 'any' for User temporarily or import User interface
  fallback?: ReactNode;
}

export const ProtectedRoute = ({ children, condition, fallback = null }: ProtectedRouteProps) => {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Optional custom condition (e.g., role check)
  if (condition && !condition(user)) {
    return <>{fallback || <Navigate to="/" replace />}</>;
  }

  return <>{children}</>;
};
