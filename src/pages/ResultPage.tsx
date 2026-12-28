import {
  Box,
  Button,
  CircularProgress,
  Stack,
  Typography,
} from '@mui/material'
import { useEffect, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import {
  fetchQuizResult,
  type QuizResult,
} from '../api/quizzes.ts'

export default function ResultPage() {
  const { id: attemptId } = useParams<{ id: string }>()
  const [searchParams] = useSearchParams()
  const quizId = searchParams.get('quizId')
  const navigate = useNavigate()

  const [result, setResult] = useState<QuizResult | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function load() {
      if (!attemptId || !quizId) {
        setError('The quiz result could not be found.')
        setLoading(false)
        return
      }

      try {
        const data = await fetchQuizResult(quizId, attemptId)
        if (!cancelled) setResult(data)
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Your result could not be loaded.',
          )
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    void load()
    return () => {
      cancelled = true
    }
  }, [attemptId, quizId])

  if (loading) {
    return (
      <Box sx={{ minHeight: 360, display: 'grid', placeItems: 'center' }}>
        <CircularProgress />
      </Box>
    )
  }

  if (error || !result || !quizId) {
    return (
      <Stack spacing={2} sx={{ py: 8, alignItems: 'center' }}>
        <Typography component="h1" variant="h5">
          Results unavailable
        </Typography>
        <Typography color="text.secondary">
          {error || 'Please finish a quiz to see your result.'}
        </Typography>
        <Button variant="contained" onClick={() => navigate('/home')}>
          Back to quizzes
        </Button>
      </Stack>
    )
  }

  const passed = result.percentage >= 60

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 900,
        mx: 'auto',
        px: { xs: 2.5, md: 0 },
        pt: { xs: 3, md: 5 },
        pb: { xs: 6, md: 12 },
      }}
    >
      <Stack spacing={{ xs: 3, md: 4 }} sx={{ alignItems: 'center' }}>
        <Box
          sx={{
            width: { xs: 76, md: 104 },
            height: { xs: 76, md: 104 },
            borderRadius: '50%',
            bgcolor: passed ? '#e4d7ff' : '#ffe1d2',
            display: 'grid',
            placeItems: 'center',
            fontSize: { xs: 38, md: 52 },
          }}
          aria-hidden
        >
          {passed ? '🏆' : '💪'}
        </Box>

        <Stack spacing={1} sx={{ alignItems: 'center', textAlign: 'center' }}>
          <Typography
            component="h1"
            sx={{
              fontSize: { xs: 32, md: 48 },
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: '-.03em',
            }}
          >
            {passed ? 'Quiz completed!' : 'Good effort!'}
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: 16, md: 18 },
              color: 'text.secondary',
              maxWidth: 560,
              lineHeight: 1.5,
            }}
          >
            You finished {result.title}. Here is how you did.
          </Typography>
        </Stack>

        <Box
          sx={{
            width: '100%',
            maxWidth: 560,
            bgcolor: 'background.paper',
            border: '1.5px solid',
            borderColor: 'text.primary',
            borderRadius: '14px',
            p: { xs: 3, md: 4 },
            boxShadow: '10px 10px 0 #e4d7ff',
          }}
        >
          <Stack spacing={2.5}>
            <Stack spacing={0.5} sx={{ alignItems: 'center' }}>
              <Typography sx={{ fontSize: 16, fontWeight: 700 }}>
                Your final score
              </Typography>

              <Typography
                sx={{
                  fontSize: { xs: 54, md: 72 },
                  lineHeight: 1,
                  fontWeight: 900,
                  color: 'primary.main',
                  letterSpacing: '-.04em',
                }}
              >
                {result.score}
                <Box
                  component="span"
                  sx={{
                    color: 'text.primary',
                    fontSize: { xs: 24, md: 30 },
                    fontWeight: 750,
                  }}
                >
                  {' '}/ {result.maxScore}
                </Box>
              </Typography>

              <Typography sx={{ fontWeight: 800, fontSize: 18 }}>
                {result.percentage}% correct
              </Typography>
            </Stack>

            <Box
              sx={{
                height: 14,
                border: '1.5px solid',
                borderColor: 'text.primary',
                borderRadius: 99,
                overflow: 'hidden',
              }}
            >
              <Box
                sx={{
                  height: '100%',
                  width: `${result.percentage}%`,
                  bgcolor: 'primary.main',
                  borderRadius: 99,
                  transition: 'width .4s ease',
                }}
              />
            </Box>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 2,
              }}
            >
              <Box
                sx={{
                  bgcolor: '#eaf7ef',
                  borderRadius: '10px',
                  p: 2,
                  textAlign: 'center',
                }}
              >
                <Typography sx={{ fontSize: 28, fontWeight: 900 }}>
                  {result.correctCount}
                </Typography>
                <Typography sx={{ fontSize: 13, fontWeight: 700 }}>
                  Correct
                </Typography>
              </Box>

              <Box
                sx={{
                  bgcolor: '#fff0ed',
                  borderRadius: '10px',
                  p: 2,
                  textAlign: 'center',
                }}
              >
                <Typography sx={{ fontSize: 28, fontWeight: 900 }}>
                  {result.totalQuestions - result.correctCount}
                </Typography>
                <Typography sx={{ fontSize: 13, fontWeight: 700 }}>
                  Incorrect
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Box>

        <Stack
          spacing={1.5}
          sx={{ width: '100%', maxWidth: 560 }}
        >
          <Button
            variant="contained"
            fullWidth
            onClick={() => navigate(`/question/${quizId}`)}
            sx={{
              minHeight: 54,
              borderRadius: '10px',
              fontSize: 16,
              fontWeight: 800,
            }}
          >
            Retake quiz
          </Button>

          <Button
            variant="outlined"
            color="inherit"
            fullWidth
            onClick={() => navigate('/home')}
            sx={{
              minHeight: 54,
              borderRadius: '10px',
              fontSize: 16,
              fontWeight: 800,
              borderWidth: 1.5,
            }}
          >
            Back to all quizzes
          </Button>
        </Stack>
      </Stack>
    </Box>
  )
}
