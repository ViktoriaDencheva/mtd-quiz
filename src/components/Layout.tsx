import { Box, Container } from '@mui/material'
import { Outlet, useLocation } from 'react-router-dom'
//import { useUser } from '../context/useUser.ts'
import Footer from './Footer.tsx'
import Navbar from './Navbar.tsx'

export default function Layout() {
  const location = useLocation()
  const showFooter = location.pathname !== '/'

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <Container component="main" sx={{ py: 4, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Outlet />
      </Container>
      {showFooter && <Footer />}
    </Box>
  )
}
