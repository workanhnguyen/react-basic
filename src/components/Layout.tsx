import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Box, Container, Typography } from '@mui/material';

export const Layout = () => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <Container component="main" sx={{ flexGrow: 1, py: 4 }} maxWidth="lg">
        <Outlet />
      </Container>
      <Box component="footer" sx={{ py: 3, textAlign: 'center', bgcolor: 'background.paper', borderTop: 1, borderColor: 'divider' }}>
        <Typography variant="body2" color="text.secondary">
          &copy; {new Date().getFullYear()} SecureApp. Best practices demo.
        </Typography>
      </Box>
    </Box>
  );
};
