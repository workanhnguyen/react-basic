import { RouteObject } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { NotFound } from './pages/NotFound';
import { protectedRoutes } from './protectedRoutes';

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/login', element: <Login /> },
      ...protectedRoutes,
      { path: '*', element: <NotFound /> }
    ]
  }
];
