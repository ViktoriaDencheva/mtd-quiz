import { AppBar, Box, Button,Container, Toolbar, Typography } from '@mui/material'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import { useUser } from '../context/useUser.ts'

const NAV_LINKS = [
  { label: 'Home', to: '/home' },
  { label: 'Leaderboard', to: '/leaderboard' },
  { label: 'Achievements', to: '/achievements' },
]

export default function Navbar() {
  const { user, logout } = useUser()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  if (!user) {
    return (
      <Box component="header" sx={{ borderBottom: '1.5px solid', borderColor: 'text.primary' }}>
        <Container sx={{ display: 'flex', alignItems: 'center', minHeight: { xs: 60, md: 72 } }}>
          <Typography
            component={RouterLink}
            to="/"
            sx={{
              color: 'text.primary',
              textDecoration: 'none',
              fontSize: { xs: '1.25rem', md: '1.5rem' },
              fontWeight: { xs: 700, md: 800 },
              letterSpacing: '-0.01em',
            }}
          >
            MTD Quiz
          </Typography>
        </Container>
      </Box>
    )
  }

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

        <Typography>{user.username}</Typography>
            <Button onClick={handleLogout} color="inherit" variant="outlined">
              Log out
            </Button>
      </Toolbar>
    </AppBar>
  )
}