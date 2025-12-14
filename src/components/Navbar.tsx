import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { ThemeToggle } from './ThemeToggle';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <AppBar position="static" color="secondary" elevation={0} sx={{ borderBottom: 1, borderColor: 'divider' }}>
      <Toolbar>
        <Typography variant="h6" component={RouterLink} to="/" sx={{ flexGrow: 1, textDecoration: 'none', color: 'inherit', fontWeight: 'bold' }}>
          SecureApp
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <Button component={RouterLink} to="/" color="inherit">Home</Button>
          
          {user && (
            <>
              <Button component={RouterLink} to="/dashboard" color="inherit">Dashboard</Button>
              {user.role === 'admin' && (
                <Button component={RouterLink} to="/admin" color="inherit">Admin</Button>
              )}
            </>
          )}

          <ThemeToggle />

          {user ? (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, ml: 2 }}>
              <Typography variant="body2" color="text.secondary">Hi, {user.username}</Typography>
              <Button onClick={handleLogout} variant="outlined" color="inherit" size="small">Logout</Button>
            </Box>
          ) : (
            <Button component={RouterLink} to="/login" variant="contained" color="primary">Login</Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};
