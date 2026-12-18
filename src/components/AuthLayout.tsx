import { Box, Typography } from '@mui/material'
import type { ReactNode } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import collage from '../assets/auth-collage.svg'

interface AuthLayoutProps {
  title: string
  subtitle: string
  panelColor: string
  children: ReactNode
}

// Shared frame for Login and Register.
// Phone: logo, form, collage below each other. Desktop: collage left, form right.
export default function AuthLayout({ title, subtitle, panelColor, children }: AuthLayoutProps) {
  return (
    <Box
      sx={{
        minHeight: '100dvh',
        position: 'relative',
        display: 'grid',
        gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
        gridTemplateRows: { xs: 'auto auto 1fr', md: '1fr' },
      }}
    >
      <Box
        component="header"
        sx={{
          position: { md: 'absolute' },
          top: { md: 56 },
          left: { md: 64 },
          px: { xs: 2, md: 0 },
          py: { xs: 2, md: 0 },
          borderBottom: { xs: '1.5px solid', md: 'none' },
        }}
      >
        <Typography
          component={RouterLink}
          to="/"
          variant="h3"
          sx={{ color: 'text.primary', textDecoration: 'none' }}
        >
          MTD Quiz
        </Typography>
      </Box>

      <Box
        component="main"
        sx={{
          gridColumn: { md: 2 },
          gridRow: { md: 1 },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          px: { xs: 2, md: 4 },
          py: 5,
        }}
      >
        <Box sx={{ width: '100%', maxWidth: 520 }}>
          <Typography variant="h1" sx={{ fontSize: { md: '2.5rem' } }}>
            {title}
          </Typography>
          <Typography sx={{ color: 'text.secondary', mt: 1, mb: 2.5 }}>{subtitle}</Typography>
          {children}
        </Box>
      </Box>

      <Box
        sx={{
          gridColumn: { md: 1 },
          gridRow: { md: 1 },
          bgcolor: panelColor,
          borderRight: { md: '1.5px solid' },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: { xs: 3, md: 4 },
        }}
      >
        {/* Only decoration, so the alt text is empty and screen readers skip it */}
        <Box
          component="img"
          src={collage}
          alt=""
          sx={{ width: '100%', maxWidth: { xs: 260, md: 672 }, height: 'auto' }}
        />
      </Box>
    </Box>
  )
}