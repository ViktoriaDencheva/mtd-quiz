import { Container } from '@mui/material'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar.tsx'

// Shared frame for every page: navbar on top, page content below
export default function Layout() {
  return (
    <>
      <Navbar />
      <Container component="main" sx={{ py: 4 }}>
        <Outlet />
      </Container>
    </>
  )
}