import { Box, Button, Skeleton, Stack, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { fetchQuizzes, type QuizSummary } from '../api/quizzes.ts'
import collage from '../assets/auth-collage.svg'
import QuizCard from '../components/QuizCard.tsx'
import { useUser } from '../context/useUser.ts'

type LoadState = { status: 'loading' } | { status: 'error' } | { status: 'done'; quizzes: QuizSummary[] }

const GRID = {
  display: 'grid',
  gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
  gap: { xs: 2, md: 4 },
}

export default function HomePage() {
  const { user } = useUser()
  const [state, setState] = useState<LoadState>({ status: 'loading' })
  const [reloadCount, setReloadCount] = useState(0)

  useEffect(() => {
    let ignore = false
    fetchQuizzes()
      .then((quizzes) => {
        if (!ignore) setState({ status: 'done', quizzes })
      })
      .catch(() => {
        if (!ignore) setState({ status: 'error' })
      })
    return () => {
      ignore = true
    }
  }, [reloadCount])

  function handleRetry() {
    setState({ status: 'loading' })
    setReloadCount((count) => count + 1)
  }

  return (
    <Box sx={{ pb: { xs: 2, md: 11 } }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          alignItems: 'center',
          gap: { xs: 3, md: 6 },
          pt: { xs: 0, md: 7 },
          pb: { xs: 3, md: 4 },
        }}
      >
        <Stack spacing={{ xs: 1.5, md: 2.5 }}>
          <Typography sx={{ color: 'primary.main', fontWeight: 700, fontSize: { xs: '2.0rem', md: '2.0rem' } }}>
            Hi, {user?.username}
          </Typography>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.75rem', md: '4.5rem' },
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: { xs: '-0.02em', md: '-0.03em' },
            }}
          >
            Pick a quiz.
          </Typography>
          <Typography sx={{ fontSize: { md: '1.125rem' }, maxWidth: 520 }}>
            Test what you know from your MTD courses — web, design, media and more. Every right answer is worth 10
            points.
          </Typography>
        </Stack>
        <Box
          component="img"
          src={collage}
          alt=""
          sx={{ width: '100%', maxWidth: { xs: 400, md: 560 }, height: 'auto', justifySelf: { md: 'end' } }}
        />
      </Box>

      <Stack direction="row" spacing={2} sx={{ alignItems: 'baseline', mb: { xs: 2, md: 4 } }}>
        <Typography variant="h2" sx={{ fontSize: { xs: '1.5rem', md: '2rem' } }}>
          All quizzes
        </Typography>
        {state.status === 'done' && (
          <Typography color="text.secondary" sx={{ fontSize: '0.875rem' }}>
            {state.quizzes.length} quizzes
          </Typography>
        )}
      </Stack>

      {state.status === 'loading' && (
        <Box sx={GRID} aria-busy="true" aria-label="Loading quizzes">
          {[1, 2, 3].map((item) => (
            <Skeleton key={item} variant="rounded" sx={{ height: { xs: 220, md: 280 }, borderRadius: 3 }} />
          ))}
        </Box>
      )}

      {state.status === 'error' && (
        <Stack role="alert" spacing={2} sx={{ alignItems: 'center', textAlign: 'center', maxWidth: 420, mx: 'auto', py: 4 }}>
          <Box
            aria-hidden
            sx={{
              width: 72,
              height: 72,
              display: 'grid',
              placeItems: 'center',
              borderRadius: '50%',
              border: '1.5px solid',
              borderColor: 'text.primary',
              bgcolor: '#ffe1d2',
              fontSize: '2rem',
              fontWeight: 900,
            }}
          >
            !
          </Box>
          <Typography variant="h3" component="p">
            Quizzes could not be loaded
          </Typography>
          <Typography sx={{ color: 'text.secondary' }}>
            Check your internet connection and try again. Your points are safe.
          </Typography>
          <Button variant="contained" onClick={handleRetry} sx={{ width: { xs: '100%', sm: 'auto' } }}>
            Try again
          </Button>
        </Stack>
      )}

      {state.status === 'done' && state.quizzes.length === 0 && (
        <Typography sx={{ color: 'text.secondary' }}>There are no quizzes yet. Please check back later.</Typography>
      )}

      {state.status === 'done' && state.quizzes.length > 0 && (
        <Box sx={GRID}>
          {state.quizzes.map((quiz) => (
            <QuizCard key={quiz.id} quiz={quiz} />
          ))}
        </Box>
      )}
    </Box>
  )
}
