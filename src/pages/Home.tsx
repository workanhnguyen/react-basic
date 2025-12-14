import { Typography, Box } from '@mui/material';

export const Home = () => {
  return (
    <Box sx={{ textAlign: 'center', mt: 4 }}>
      <Typography variant="h2" component="h1" gutterBottom fontWeight="bold">
        Welcome to SecureApp
      </Typography>
      <Typography variant="h5" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
        This is a demonstration of protected routes in React using Material UI. 
        Some pages require you to be logged in, and some require specific roles.
      </Typography>
    </Box>
  );
};
