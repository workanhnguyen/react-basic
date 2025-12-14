import { useNavigate } from 'react-router-dom';
import { Paper, Typography, Button, Box, Stack } from '@mui/material';
import LockIcon from '@mui/icons-material/Lock';

export const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
      <Paper elevation={3} sx={{ p: 5, maxWidth: 500, textAlign: 'center', borderColor: 'warning.main', borderWidth: 1, borderStyle: 'solid' }}>
        <LockIcon color="warning" sx={{ fontSize: 60, mb: 2 }} />
        <Typography variant="h3" component="h1" gutterBottom fontWeight="bold" color="warning.main">
          Access Denied
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          You have no authorization to access this page.
        </Typography>
        
        <Stack direction="row" spacing={2} justifyContent="center">
          <Button onClick={() => navigate(-1)} variant="outlined" color="inherit">
            Go Back
          </Button>
          <Button onClick={() => navigate('/')} variant="contained" color="primary">
            Go Home
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
};
