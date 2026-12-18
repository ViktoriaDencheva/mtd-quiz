import { Link, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout.tsx'

export default function RegisterPage() {
  return (
    <AuthLayout
      title="Create your account."
      subtitle="Your username is shown on the leaderboard."
      panelColor="secondary.main"
    >
      <Typography sx={{ color: 'text.secondary', textAlign: { md: 'center' } }}>
        Already registered?{' '}
        <Link component={RouterLink} to="/login" underline="hover" sx={{ fontWeight: 700 }}>
          Log in
        </Link>
      </Typography>
    </AuthLayout>
  )
}