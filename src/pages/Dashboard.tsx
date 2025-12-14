import { useAuth } from '../contexts/AuthContext';
import { Paper, Typography, Alert, Box } from '@mui/material';

export const Dashboard = () => {
  const { user } = useAuth();

  return (
    <Box sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4, border: 1, borderColor: 'divider' }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Dashboard
        </Typography>
        <Typography variant="h6" color="text.secondary" paragraph>
          Welcome back, <Box component="span" color="primary.main" fontWeight="bold">{user.username}</Box>!
        </Typography>
        
        <Alert severity="info" variant="outlined" sx={{ mt: 2 }}>
          This is a protected route. You can only see this if you are logged in.
        </Alert>
      </Paper>
    </Box>
  );
};
