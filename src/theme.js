import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    mode: 'light',
    background: {
      default: '#f6f5f1',
      paper: '#ffffff',
    },
    primary: {
      main: '#38618c',
    },
    text: {
      primary: '#18181b',
      secondary: '#5c5c63',
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: ['Hanken Grotesk', 'Segoe UI', 'sans-serif'].join(','),
  },
})
