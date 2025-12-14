import { RouteObject } from 'react-router-dom';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Dashboard } from './pages/Dashboard';
import { Admin } from './pages/Admin';
import { Unauthorized } from './pages/Unauthorized';

export const protectedRoutes: RouteObject[] = [
  { 
    path: '/dashboard', 
    element: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    ) 
  },
  { 
    path: '/admin', 
    element: (
      <ProtectedRoute 
        condition={(user) => user.role === 'admin'}
        fallback={<Unauthorized />}
      >
        <Admin />
      </ProtectedRoute>
    ) 
  }
];
