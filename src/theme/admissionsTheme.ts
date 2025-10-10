import { createTheme } from '@mui/material/styles';

// Define the pastel color palette
const pastelPalette = {
  primary: {
    main: '#6EA8FE',
  },
  secondary: {
    main: '#F7B2D9',
  },
  success: {
    main: '#9BE7C4',
  },
  warning: {
    main: '#FFD79A',
  },
  error: {
    main: '#FFB3B3',
  },
  info: {
    main: '#A3D8FF',
  },
  background: {
    default: '#F7F9FC',
    paper: '#FFFFFF',
  },
  text: {
    primary: '#0F172A',
    secondary: '#475569',
  },
};

// Create a theme instance with MUI v5/v7 styling
const admissionsTheme = createTheme({
  palette: pastelPalette,
  typography: {
    fontFamily: '"Inter", "Poppins", "Roboto", sans-serif',
    h4: {
      fontWeight: 600,
      fontSize: '1.75rem',
    },
    h5: {
      fontWeight: 600,
      fontSize: '1.5rem',
    },
    h6: {
      fontWeight: 600,
      fontSize: '1.25rem',
    },
    body1: {
      fontSize: '1rem',
    },
    body2: {
      fontSize: '0.875rem',
    },
  },
  shape: {
    borderRadius: 16,
  },
  shadows: [
    'none',
    '0 4px 12px rgba(15,23,42,0.05)',
    '0 6px 20px rgba(15,23,42,0.06)',
    '0 10px 24px rgba(15,23,42,0.07)',
    '0 16px 40px rgba(15,23,42,0.08)',
    '0 4px 12px rgba(15,23,42,0.05)',
    '0 6px 20px rgba(15,23,42,0.06)',
    '0 10px 24px rgba(15,23,42,0.07)',
    '0 16px 40px rgba(15,23,42,0.08)',
    '0 4px 12px rgba(15,23,42,0.05)',
    '0 6px 20px rgba(15,23,42,0.06)',
    '0 10px 24px rgba(15,23,42,0.07)',
    '0 16px 40px rgba(15,23,42,0.08)',
    '0 4px 12px rgba(15,23,42,0.05)',
    '0 6px 20px rgba(15,23,42,0.06)',
    '0 10px 24px rgba(15,23,42,0.07)',
    '0 16px 40px rgba(15,23,42,0.08)',
    '0 4px 12px rgba(15,23,42,0.05)',
    '0 6px 20px rgba(15,23,42,0.06)',
    '0 10px 24px rgba(15,23,42,0.07)',
    '0 16px 40px rgba(15,23,42,0.08)',
    '0 4px 12px rgba(15,23,42,0.05)',
    '0 6px 20px rgba(15,23,42,0.06)',
    '0 10px 24px rgba(15,23,42,0.07)',
    '0 16px 40px rgba(15,23,42,0.08)',
  ],
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 20,
        },
        elevation1: {
          boxShadow: '0 4px 12px rgba(15,23,42,0.05)',
        },
        elevation2: {
          boxShadow: '0 6px 20px rgba(15,23,42,0.06)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          textTransform: 'none',
          fontWeight: 600,
          transition: 'all 150ms ease-in-out',
        },
        contained: {
          boxShadow: '0 4px 12px rgba(15,23,42,0.05)',
          '&:hover': {
            boxShadow: '0 10px 24px rgba(15,23,42,0.07)',
            transform: 'translateY(-2px)',
          },
        },
        outlined: {
          borderRadius: 16,
        },
      },
    },
    MuiInput: {
      styleOverrides: {
        root: {
          borderRadius: 16,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          boxShadow: '0 6px 20px rgba(15,23,42,0.06)',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
    MuiFormControl: {
      styleOverrides: {
        root: {
          marginBottom: 16,
        },
      },
    },
  },
});

export default admissionsTheme;