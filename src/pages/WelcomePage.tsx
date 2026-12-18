import { Box, Button, Stack, Typography } from '@mui/material'
import { Link as RouterLink, Navigate } from 'react-router-dom'
import collage from '../assets/auth-collage.svg'
import { useUser } from '../context/useUser.ts'

const FEATURES = [
  {
    title: '6–8 questions',
    text: 'Every quiz is short. 10 points for each right answer — retake it any time, the new score replaces the old one.',
    color: '#ffe1d2',
  },
  {
    title: 'Play with friends',
    text: 'Find your classmates on the leaderboard and see who knows the most.',
    color: 'secondary.main',
  },
  {
    title: 'Unlock achievements',
    text: 'Collect points across all quizzes and unlock new characters.',
    color: '#e4d7ff',
  },
]

// Landing page for visitors who are not logged in yet
export default function WelcomePage() {
  const { user, isLoading } = useUser()

  // Wait until we know if a saved login is still valid
  if (isLoading) return null
  // Logged-in users don't need the welcome page
  if (user) return <Navigate to="/home" replace />

  return (
    <Box sx={{ py: { xs: 1, md: 8 } }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          alignItems: 'center',
          gap: { xs: 3, md: 6 },
        }}
      >
        <Stack spacing={{ xs: 3, md: 3.5 }}>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.75rem', md: '4.5rem' },
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: '-0.03em',
            }}
          >
            How much MTD do you know?
          </Typography>
          <Typography sx={{ fontSize: { md: '1.125rem' }, maxWidth: 540 }}>
            Short quizzes on the topics of the MTD bachelor. Earn 10 points per right answer, climb
            the leaderboard with your friends and unlock achievements.
          </Typography>

          {/* On the phone the collage sits between the text and the buttons, like in Figma */}
          <Box
            component="img"
            src={collage}
            alt=""
            sx={{ display: { md: 'none' }, width: '100%', maxWidth: 400, height: 'auto' }}
          />

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 1.5, sm: 2 }}>
            <Button component={RouterLink} to="/register" variant="contained">
              Register
            </Button>
            <Button
              component={RouterLink}
              to="/login"
              variant="outlined"
              sx={{ bgcolor: 'background.paper', color: 'text.primary', borderColor: 'text.primary', borderWidth: 1.5 }}
            >
              Log in
            </Button>
          </Stack>
        </Stack>

        <Box
          component="img"
          src={collage}
          alt=""
          sx={{ display: { xs: 'none', md: 'block' }, width: '100%', maxWidth: 588, height: 'auto', justifySelf: 'end' }}
        />
      </Box>

      {/* The feature cards are only in the desktop design */}
      <Box
        component="ul"
        sx={{
          display: { xs: 'none', md: 'grid' },
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 4,
          listStyle: 'none',
          p: 0,
          mt: 10,
          mb: 0,
        }}
      >
        {FEATURES.map((feature) => (
          <Box
            component="li"
            key={feature.title}
            sx={{ bgcolor: feature.color, border: '1.5px solid', borderRadius: 3, p: 3.5 }}
          >
            <Typography variant="h2" component="h2" sx={{ mb: 1.5 }}>
              {feature.title}
            </Typography>
            <Typography>{feature.text}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  )
}