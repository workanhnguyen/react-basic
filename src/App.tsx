import { useRoutes } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { routes } from './routes';

function App() {
  const routing = useRoutes(routes);

  return (
    <AuthProvider>
      {routing}
    </AuthProvider>
  );
}


export default App;
