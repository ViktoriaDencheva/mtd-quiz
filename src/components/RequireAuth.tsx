import { Box, CircularProgress } from '@mui/material'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useUser } from '../context/useUser.ts'

// Wraps pages that only logged-in users may see.
// Everyone else is sent to Login and comes back here afterwards.
export default function RequireAuth() {
  const { user, isLoading } = useUser()
  const location = useLocation()

  // After a reload we first have to ask the server who the saved token belongs to
  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress aria-label="Loading" />
      </Box>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}