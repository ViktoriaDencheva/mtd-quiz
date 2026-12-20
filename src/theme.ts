import { createTheme } from '@mui/material/styles'

const INK = '#0b0b0b'
const ERROR = '#c8261a'

// Colors, font and base styles from the Figma design system
export const theme = createTheme({
  palette: {
    primary: { main: '#2643ff' },
    secondary: { main: '#ebff74', contrastText: INK },
    error: { main: ERROR },
    background: { default: '#f7f3ee', paper: '#ffffff' },
    text: { primary: INK, secondary: '#5c5852' },
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: '"Figtree Variable", sans-serif',
    h1: { fontSize: '2rem', fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.015em' },
    h2: { fontSize: '1.5rem', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.01em' },
    h3: { fontSize: '1.25rem', fontWeight: 700, lineHeight: 1.2, letterSpacing: '-0.005em' },
    body1: { fontSize: '1rem', lineHeight: 1.5 },
    button: { fontSize: '1rem', fontWeight: 700, lineHeight: 1.2, textTransform: 'none' },
    caption: { fontSize: '0.75rem', fontWeight: 500, lineHeight: 1.3 },
  },
  components: {
    MuiContainer: {
      styleOverrides: {
        root: { paddingLeft: 24, paddingRight: 24 },
        maxWidthLg: { '@media (min-width: 1200px)': { maxWidth: 1488 } },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        // 48px is big enough to tap comfortably on a phone
        root: { minHeight: 48, padding: '12px 24px' },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: '#ffffff',
          '& .MuiOutlinedInput-notchedOutline': { borderColor: INK, borderWidth: 1.5 },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderWidth: 2.5 },
          '&.Mui-error .MuiOutlinedInput-notchedOutline': { borderColor: ERROR },
        },
        input: { height: 'auto', padding: '12px 16px', lineHeight: 1.5 },
      },
    },
  },
})