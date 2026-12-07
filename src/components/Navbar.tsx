import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'

const NAV_LINKS = [
  { label: 'Home', to: '/home' },
  { label: 'Create Quiz', to: '/create' },
  { label: 'Leaderboard', to: '/leaderboard' },
  { label: 'Achievements', to: '/achievements' },
]

export default function Navbar() {
  return (
    <AppBar position="static">
      <Toolbar sx={{ gap: 2, flexWrap: 'wrap' }}>
        <Typography
          variant="h6"
          component={RouterLink}
          to="/"
          sx={{ color: 'inherit', textDecoration: 'none' }}
        >
          MTD Quiz
        </Typography>

        <Box sx={{ display: 'flex', gap: 1, flexGrow: 1, flexWrap: 'wrap' }}>
          {NAV_LINKS.map((link) => (
            <Button key={link.to} component={RouterLink} to={link.to} color="inherit">
              {link.label}
            </Button>
          ))}
        </Box>

        <Button component={RouterLink} to="/login" color="inherit" variant="outlined">
          Login
        </Button>
      </Toolbar>
    </AppBar>
  )
}