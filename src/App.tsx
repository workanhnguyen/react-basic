import { useRoutes } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { Layout } from './components/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Admin } from './pages/Admin';
import { Unauthorized } from './pages/Unauthorized';
import { NotFound } from './pages/NotFound';

function App() {
  const routes = useRoutes([
    {
      element: <Layout />,
      children: [
        { path: '/', element: <Home /> },
        { path: '/login', element: <Login /> },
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
        },
        { path: '*', element: <NotFound /> }
      ]
    }
  ]);

  return (
    <AuthProvider>
      {routes}
    </AuthProvider>
  );
}

export default App;
