import { Box, Button, Stack, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import { useUser } from '../context/useUser.ts'

const CARDS = [
  { digit: '4', color: '#ffe1d2', rotate: 6 },
  { digit: '0', color: 'secondary.main', rotate: -4 },
  { digit: '4', color: '#e4d7ff', rotate: 3 },
]

export default function NotFoundPage() {
  const { user } = useUser()

  return (
    <Stack
      spacing={{ xs: 2.5, md: 3.5 }}
      sx={{
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        py: { xs: 3, md: 6 },
      }}
    >
      <Stack direction="row" spacing={{ xs: 1, md: 2 }} aria-hidden sx={{ pb: { xs: 0, md: 1 } }}>
        {CARDS.map((card, index) => (
          <Box
            key={index}
            sx={{
              display: 'grid',
              placeItems: 'center',
              width: { xs: 92, md: 200 },
              height: { xs: 110, md: 240 },
              bgcolor: card.color,
              border: '1.5px solid',
              borderColor: 'text.primary',
              borderRadius: 1,
              transform: `rotate(${card.rotate}deg)`,
              fontSize: { xs: '6rem', md: '12.5rem' },
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: '-0.03em',
            }}
          >
            {card.digit}
          </Box>
        ))}
      </Stack>

      <Typography
        variant="h1"
        sx={{
          fontSize: { xs: '2rem', md: '2.75rem' },
          fontWeight: { xs: 800, md: 900 },
          lineHeight: { xs: 1.1, md: 1 },
          letterSpacing: { xs: '-0.015em', md: '-0.02em' },
        }}
      >
        This page does not exist.
      </Typography>
      <Typography sx={{ color: 'text.secondary', fontSize: { md: '1.125rem' }, maxWidth: 560 }}>
        The link might be broken or the quiz was deleted. Your points are safe.
      </Typography>

      <Button
        component={RouterLink}
        to={user ? '/home' : '/'}
        variant="contained"
        sx={{ width: { xs: '100%', sm: 'auto' } }}
      >
        {user ? 'Back to quizzes' : 'Back to start'}
      </Button>
    </Stack>
  )
}