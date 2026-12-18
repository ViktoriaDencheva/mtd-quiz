import { Link, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout.tsx'

export default function LoginPage() {
  return (
    <AuthLayout title="Welcome back." subtitle="Log in to keep playing." panelColor="#e4d7ff">
      <Typography sx={{ color: 'text.secondary', textAlign: { md: 'center' } }}>
        No account yet?{' '}
        <Link component={RouterLink} to="/register" underline="hover" sx={{ fontWeight: 700 }}>
          Create one
        </Link>
      </Typography>
    </AuthLayout>
  )
}