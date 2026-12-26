import {
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  Link,
  Popover,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material'
import { useState } from 'react'
import { NavLink, Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import closeIcon from '../assets/icons/close.svg'
import menuIcon from '../assets/icons/menu.svg'
import { useUser } from '../context/useUser.ts'
import AccountAvatar from './AccountAvatar.tsx'

const NAV_LINKS = [
  { label: 'Quizzes', to: '/home' },
  { label: 'Leaderboard', to: '/leaderboard' },
  { label: 'Achievements', to: '/achievements' },
]

function Logo({ to }: { to: string }) {
  return (
    <Typography
      component={RouterLink}
      to={to}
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
  )
}

function HeaderBar({ children }: { children: React.ReactNode }) {
  return (
    <Box component="header" sx={{ borderBottom: '1.5px solid', borderColor: 'text.primary' }}>
      <Container
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          minHeight: { xs: 60, md: 72 },
        }}
      >
        {children}
      </Container>
    </Box>
  )
}

export default function Navbar() {
  const { user, logout } = useUser()
  const navigate = useNavigate()
  const location = useLocation()
  const theme = useTheme()
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'), { noSsr: true })
  const [accountAnchor, setAccountAnchor] = useState<HTMLElement | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  // Close the menus when the page changes
  const [lastPath, setLastPath] = useState(location.pathname)
  if (lastPath !== location.pathname) {
    setLastPath(location.pathname)
    setAccountAnchor(null)
    setMenuOpen(false)
  }

  function handleLogout() {
    setAccountAnchor(null)
    setMenuOpen(false)
    logout()
    navigate('/login')
  }

 // Before login/register: only the logo, like "Header (logged out)" in Figma
  if (!user) {
    return (
      <HeaderBar>
        <Logo to="/" />
      </HeaderBar>
    )
  }

  if (isDesktop) {
    return (
      <HeaderBar>
        <Logo to="/home" />

        <Stack direction="row" spacing={4} sx={{ alignItems: 'center' }}>
          <Stack component="nav" aria-label="Main" direction="row" spacing={4}>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                component={NavLink}
                to={link.to}
                underline="none"
                sx={{
                  py: 0.75,
                  color: 'text.primary',
                  borderBottom: '2px solid transparent',
                  '&:hover': { color: 'primary.main' },
                  // NavLink adds the "active" class to the link of the current page
                  '&.active': { color: 'primary.main', fontWeight: 700, borderColor: 'primary.main' },
                }}
              >
                {link.label}
              </Link>
            ))}
          </Stack>

          <IconButton
            aria-label="Account menu"
            aria-haspopup="true"
            aria-expanded={accountAnchor !== null}
            onClick={(event) => setAccountAnchor(event.currentTarget)}
            sx={{ p: 0.5 }}
          >
            <AccountAvatar user={user} size={40} />
          </IconButton>
        </Stack>

        <Popover
          open={accountAnchor !== null}
          anchorEl={accountAnchor}
          onClose={() => setAccountAnchor(null)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          slotProps={{
            paper: {
              elevation: 0,
              sx: { mt: 1, width: 280, p: 2.5, border: '1.5px solid', borderColor: 'text.primary', borderRadius: 3 },
            },
          }}
        >
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <AccountAvatar user={user} size={48} />
            <Typography sx={{ fontWeight: 700 }}>{user.username}</Typography>
          </Stack>
          <Divider sx={{ my: 1.5, borderBottomWidth: 1.5, borderColor: 'text.primary' }} />
          <Link component={RouterLink} to="/avatar" underline="hover" color="text.primary" sx={{ display: 'block', py: 1.25 }}>
            Change avatar
          </Link>
          <Link
            component="button"
            onClick={handleLogout}
            underline="hover"
            color="text.primary"
            sx={{ display: 'block', py: 1.25, font: 'inherit' }}
          >
            Log out
          </Link>
        </Popover>
      </HeaderBar>
    )
  }

  // Phone: logo, avatar and a burger button that opens the full-screen menu
  return (
    <HeaderBar>
      <Logo to="/home" />

      <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
        <AccountAvatar user={user} size={32} />
        <IconButton aria-label="Open menu" onClick={() => setMenuOpen(true)} sx={{ width: 44, height: 44, borderRadius: 2 }}>
          <img src={menuIcon} alt="" width={20} height={19} />
        </IconButton>
      </Stack>

      <Drawer
        anchor="top"
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        slotProps={{ paper: { sx: { height: '100%', bgcolor: 'background.default' } } }}
      >
        <HeaderBar>
          <Logo to="/home" />
          <IconButton aria-label="Close menu" onClick={() => setMenuOpen(false)} sx={{ width: 44, height: 44, p: 0, mr: -1.5 }}>
            <img src={closeIcon} alt="" width={44} height={44} />
          </IconButton>
        </HeaderBar>

        <Container sx={{ pt: 4, pb: 5 }}>
          <Stack component="nav" aria-label="Main" spacing={1}>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                component={NavLink}
                to={link.to}
                underline="none"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  py: 1.5,
                  fontSize: '2rem',
                  fontWeight: 800,
                  lineHeight: 1.1,
                  letterSpacing: '-0.015em',
                  color: 'text.primary',
                  // Blue text and a small dot for the current page
                  '&.active': { color: 'primary.main' },
                  '&.active::before': {
                    content: '""',
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    bgcolor: 'primary.main',
                  },
                }}
              >
                {link.label}
              </Link>
            ))}
          </Stack>

          <Divider sx={{ mt: 1, mb: 3, borderBottomWidth: 1.5, borderColor: 'text.primary' }} />

          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <AccountAvatar user={user} size={48} />
            <Typography sx={{ fontWeight: 700 }}>{user.username}</Typography>
          </Stack>
          <Link
            component={RouterLink}
            to="/avatar"
            underline="hover"
            sx={{ display: 'inline-block', mt: 1, fontWeight: 700 }}
          >
            Change avatar
          </Link>

          <Button
            variant="outlined"
            fullWidth
            onClick={handleLogout}
            sx={{ mt: 3, bgcolor: 'background.paper', color: 'text.primary', borderColor: 'text.primary', borderWidth: 1.5 }}
          >
            Log out
          </Button>
        </Container>
      </Drawer>
    </HeaderBar>
  )
}