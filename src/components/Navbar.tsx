import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material'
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
          {user &&
            NAV_LINKS.map((link) => (
            <Button key={link.to} component={RouterLink} to={link.to} color="inherit">
              {link.label}
            </Button>
          ))}
        </Box>

        {user ? (
          <>
            <Typography>{user.username}</Typography>
            <Button onClick={handleLogout} color="inherit" variant="outlined">
              Log out
            </Button>
          </>
        ) : (
          <Button component={RouterLink} to="/login" color="inherit" variant="outlined">
            Log in
          </Button>
        )}
      </Toolbar>
    </AppBar>
  )
}