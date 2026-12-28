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
  fetchAnswerFeedback,
  type AnswerFeedback,
} from '../api/quizzes.ts'

export default function FeedbackPage() {
  const { id: attemptId } = useParams<{ id: string }>()
  const [searchParams] = useSearchParams()
  const quizId = searchParams.get('quizId')
  const navigate = useNavigate()

  const [feedback, setFeedback] = useState<AnswerFeedback | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function load() {
      if (!attemptId || !quizId) {
        setError('The quiz feedback could not be found.')
        setLoading(false)
        return
      }

      try {
        const data = await fetchAnswerFeedback(quizId, attemptId)
        if (!cancelled) setFeedback(data)
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Feedback could not be loaded.',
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

  if (error || !feedback || !quizId || !attemptId) {
    return (
      <Stack spacing={2} sx={{ py: 8, alignItems: 'center' }}>
        <Typography component="h1" variant="h5">
          Feedback unavailable
        </Typography>
        <Typography color="text.secondary">
          {error || 'Please return to your quiz and try again.'}
        </Typography>
        <Button variant="contained" onClick={() => navigate('/home')}>
          Back to quizzes
        </Button>
      </Stack>
    )
  }

  const isCorrect = feedback.correct

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 960,
        mx: 'auto',
        px: { xs: 2.5, md: 0 },
        pt: { xs: 2, md: 4 },
        pb: { xs: 5, md: 10 },
      }}
    >
      <Stack spacing={{ xs: 3, md: 4 }}>
        <Stack
          direction="row"
            sx={{
                alignItems: 'center',
                justifyContent: 'space-between',
            }}
        >
          <Typography sx={{ fontWeight: 700, fontSize: 14 }}>
            {feedback.title}
          </Typography>

          <Typography sx={{ fontWeight: 700, fontSize: 14 }}>
            {feedback.questionNumber} / {feedback.totalQuestions}
          </Typography>
        </Stack>

        <Box
          sx={{
            height: 10,
            borderRadius: 99,
            bgcolor: '#e5e1dc',
            overflow: 'hidden',
          }}
        >
          <Box
            sx={{
              height: '100%',
              width: `${(feedback.questionNumber / feedback.totalQuestions) * 100}%`,
              bgcolor: 'primary.main',
              borderRadius: 99,
            }}
          />
        </Box>

        <Box
          sx={{
            p: { xs: 2.5, md: 3 },
            borderRadius: '14px',
            border: '1.5px solid',
            borderColor: isCorrect ? '#198754' : '#d94343',
            bgcolor: isCorrect ? '#eaf7ef' : '#fff0ed',
          }}
        >
          <Stack direction="row" spacing={1.5} 
          sx={{
                alignItems: 'center',
              }}>
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: '50%',
                bgcolor: isCorrect ? '#198754' : '#d94343',
                color: '#fff',
                display: 'grid',
                placeItems: 'center',
                fontSize: 22,
                fontWeight: 900,
                flexShrink: 0,
              }}
            >
              {isCorrect ? '✓' : '×'}
            </Box>

            <Box>
              <Typography
                sx={{
                  fontWeight: 900,
                  fontSize: { xs: 22, md: 28 },
                  lineHeight: 1.15,
                }}
              >
                {isCorrect ? 'Correct answer!' : 'Not quite!'}
              </Typography>

              <Typography sx={{ mt: 0.5, fontSize: 14 }}>
                {isCorrect
                  ? 'You earned 10 points.'
                  : 'The correct answer is highlighted below.'}
              </Typography>
            </Box>
          </Stack>
        </Box>

        <Stack spacing={1}>
          <Typography
            component="h1"
            sx={{
              fontSize: { xs: 26, md: 36 },
              fontWeight: 900,
              lineHeight: 1.12,
              letterSpacing: '-.025em',
            }}
          >
            {feedback.questionText}
          </Typography>
        </Stack>

        <Stack spacing={1.5}>
          {feedback.answers.map((answer, index) => {
            const isAnswerCorrect = index === feedback.correctIndex
            const isSelected = index === feedback.selectedIndex
            const isWrongSelection = isSelected && !isAnswerCorrect

            let borderColor = '#0b0b0b'
            let background = '#fff'
            let marker = String.fromCharCode(65 + index)
            let markerBackground = 'transparent'
            let markerColor = '#0b0b0b'

            if (isAnswerCorrect) {
              borderColor = '#198754'
              background = '#eaf7ef'
              marker = '✓'
              markerBackground = '#198754'
              markerColor = '#fff'
            } else if (isWrongSelection) {
              borderColor = '#d94343'
              background = '#fff0ed'
              marker = '×'
              markerBackground = '#d94343'
              markerColor = '#fff'
            }

            return (
              <Box
                key={`${index}-${answer}`}
                sx={{
                  minHeight: 68,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  px: { xs: 2, md: 3 },
                  py: 1.5,
                  border: '1.5px solid',
                  borderColor,
                  bgcolor: background,
                  borderRadius: '12px',
                }}
              >
                <Box
                  sx={{
                    width: 34,
                    height: 34,
                    borderRadius: '50%',
                    border: '1.5px solid',
                    borderColor,
                    bgcolor: markerBackground,
                    color: markerColor,
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                    fontWeight: 900,
                  }}
                >
                  {marker}
                </Box>

                <Typography
                  sx={{
                    fontSize: { xs: 15, md: 17 },
                    fontWeight: isAnswerCorrect || isSelected ? 750 : 550,
                    flex: 1,
                  }}
                >
                  {answer}
                </Typography>

                {isSelected && (
                  <Typography
                    sx={{
                      fontSize: 12,
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      color: isAnswerCorrect ? '#198754' : '#d94343',
                    }}
                  >
                    Your answer
                  </Typography>
                )}
              </Box>
            )
          })}
        </Stack>

        <Box
          sx={{
            p: { xs: 2.5, md: 3 },
            borderRadius: '12px',
            bgcolor: '#e4d7ff',
          }}
        >
          <Typography sx={{ fontSize: 18, fontWeight: 900, mb: 1 }}>
            Why?
          </Typography>
          <Typography sx={{ fontSize: 16, lineHeight: 1.6 }}>
            {feedback.explanation}
          </Typography>
        </Box>

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
          sx={{
                alignItems: 'center',
              }}
        >
          <Box sx={{ flex: 1 }}>
            <Typography sx={{ fontSize: 13, color: 'text.secondary' }}>
              Your score
            </Typography>
            <Typography sx={{ fontSize: 24, fontWeight: 900 }}>
              {feedback.score} / {feedback.maxScore} pts
            </Typography>
          </Box>

          <Button
            variant="contained"
            onClick={() => {
              if (feedback.isLast) {
                navigate(`/result/${attemptId}?quizId=${quizId}`)
              } else {
                navigate(
                  `/question/${quizId}?attempt=${attemptId}`,
                )
              }
            }}
            sx={{
              minHeight: 52,
              px: 4,
              borderRadius: '10px',
              fontWeight: 800,
            }}
          >
            {feedback.isLast ? 'See results' : 'Next question'}
            <Box component="span" sx={{ ml: 1 }} aria-hidden>
              →
            </Box>
          </Button>
        </Stack>
      </Stack>
    </Box>
  )
}
