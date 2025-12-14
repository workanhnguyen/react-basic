import { Paper, Typography, Alert, Box, Button, Stack } from '@mui/material';
import SecurityIcon from '@mui/icons-material/Security';
import SettingsIcon from '@mui/icons-material/Settings';

export const Admin = () => {
  return (
    <Box sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4, borderTop: 4, borderColor: 'primary.main' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
          <SecurityIcon color="primary" sx={{ fontSize: 40 }} />
          <Typography variant="h4" component="h1" fontWeight="bold" color="text.primary">
            Admin Console
          </Typography>
        </Box>

        <Typography variant="h6" color="text.secondary" paragraph>
          Welcome, Administrator. You have full access to the system settings.
        </Typography>
        
        <Alert severity="success" variant="outlined" sx={{ mt: 2, mb: 4 }}>
          <strong>Secure Connection:</strong> Verified Admin Privileges active.
        </Alert>

        <Stack direction="row" spacing={2}>
          <Button variant="contained" startIcon={<SettingsIcon />}>
            System Settings
          </Button>
          <Button variant="outlined">
            Manage Users
          </Button>
          <Button variant="outlined" color="error">
            View Logs
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
};
