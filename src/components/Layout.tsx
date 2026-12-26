import { Box, Container } from '@mui/material'
import { Outlet } from 'react-router-dom'
import { useUser } from '../context/useUser.ts'
import Footer from './Footer.tsx'
import Navbar from './Navbar.tsx'

// Shared frame for every page: navbar on top, page content below, footer for logged-in users
export default function Layout() {
  const { user } = useUser()

  return (
    // The page fills at least the screen, so the footer stays at the bottom on short pages
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <Container component="main" sx={{ py: 4, flexGrow: 1 }}>
        <Outlet />
      </Container>
      {user && <Footer />}
    </Box>
  )
}
