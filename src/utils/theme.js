import { createTheme } from '@mui/material/styles'

// The colors live in index.css as CSS variables. MUI needs real color values
// (not var(...)) to work out hover shades, so we read them from the stylesheet.
export const cssVar = (name, fallback) => {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  return value || fallback
}

export const createAppTheme = () =>
  createTheme({
    palette: {
      primary: {
        main: cssVar('--primary-color', '#6366f1'),
        dark: cssVar('--secondary-color', '#4f46e5'),
      },
      success: { main: cssVar('--success-color', '#16a34a') },
      warning: { main: cssVar('--warning-color', '#f59e0b') },
      error: { main: cssVar('--danger-color', '#ef4444') },
      background: {
        default: cssVar('--background-color', '#f8fafc'),
        paper: cssVar('--surface-color', '#ffffff'),
      },
      text: {
        primary: cssVar('--text-primary', '#1e293b'),
        secondary: cssVar('--text-secondary', '#64748b'),
      },
      divider: cssVar('--border-color', '#e2e8f0'),
    },
    shape: { borderRadius: 8 },
    typography: {
      fontFamily: cssVar('--font-family', 'system-ui, sans-serif'),
      button: { textTransform: 'none', fontWeight: 600 },
    },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
      },
      MuiTableCell: {
        styleOverrides: {
          head: {
            fontWeight: 600,
            fontSize: '0.8rem',
            color: cssVar('--text-secondary', '#64748b'),
            backgroundColor: cssVar('--background-color', '#f8fafc'),
            whiteSpace: 'nowrap',
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: { borderRadius: 12 },
        },
      },
    },
  })
