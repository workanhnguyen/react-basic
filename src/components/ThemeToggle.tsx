import { IconButton, useTheme } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { useColorMode } from '../contexts/ThemeContext';

export const ThemeToggle = () => {
  const theme = useTheme();
  const { toggleColorMode } = useColorMode();
  const isDark = theme.palette.mode === 'dark';

  return (
    <IconButton onClick={toggleColorMode} color="inherit">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={theme.palette.mode}
          initial={{ y: -20, opacity: 0, rotate: -90 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 20, opacity: 0, rotate: 90 }}
          transition={{ duration: 0.2 }}
        >
          {isDark ? <Brightness7Icon /> : <Brightness4Icon />}
        </motion.div>
      </AnimatePresence>
    </IconButton>
  );
};
