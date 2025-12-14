import { PaletteMode, ThemeOptions } from '@mui/material';

export const getDesignTokens = (mode: PaletteMode): ThemeOptions => ({
  palette: {
    mode,
    ...(mode === 'light'
      ? {
          // Light Mode
          primary: {
            main: '#4f46e5', // Indigo
            contrastText: '#ffffff',
          },
          secondary: {
            main: '#f3f4f6', // Gray 100
            contrastText: '#1f2937', // Gray 800
          },
          background: {
            default: '#f9fafb', // Gray 50
            paper: '#ffffff',
          },
          text: {
            primary: '#111827', // Gray 900
            secondary: '#6b7280', // Gray 500
          },
        }
      : {
          // Dark Mode
          primary: {
            main: '#6366f1', // Indigo
            contrastText: '#ffffff',
          },
          secondary: {
            main: '#242932',
            contrastText: '#ffffff',
          },
          background: {
            default: '#0f1115',
            paper: '#1a1d24',
          },
          text: {
            primary: '#ffffff',
            secondary: '#a1a1aa',
          },
        }),
  },
  typography: {
    fontFamily: '"Outfit", "Google Sans Flex", "Google Sans", "Helvetica Neue", "sans-serif"',
    fontSize: 16, // Base size
    h1: { fontSize: '2rem', fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.2 },
    h2: { fontSize: '1.5rem', fontWeight: 500, letterSpacing: '-0.01em', lineHeight: 1.3 },
    h3: { fontSize: '1.25rem', fontWeight: 500, lineHeight: 1.4 },
    h4: { fontSize: '1.125rem', fontWeight: 500 },
    h6: { fontSize: '1rem', fontWeight: 500 },
    body1: { fontSize: '1rem', lineHeight: 1.6, letterSpacing: '0.005em' }, // 16px
    body2: { fontSize: '0.875rem', lineHeight: 1.5 }, // 14px
    button: { textTransform: 'none', fontWeight: 500, fontSize: '0.875rem' },
  },
  shape: {
    borderRadius: 12, // More rounded like Gemini
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '20px', // Gemini pill buttons
          padding: '8px 20px',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          borderRadius: '16px',
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
        },
      },
    },
  },
});
