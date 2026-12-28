import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  LinearProgress,
  Stack,
  Typography,
} from '@mui/material'
import { useEffect, useState } from 'react'
import {
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router-dom'
import {
  fetchCurrentQuestion,
  startQuizAttempt,
  submitQuizAnswer,
  type QuizQuestion,
} from '../api/quizzes.ts'

export default function QuestionPage() {
  const { id: quizId } = useParams<{ id: string }>()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const attemptId = searchParams.get('attempt')
  const [question, setQuestion] = useState<QuizQuestion | null>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [leaveOpen, setLeaveOpen] = useState(false)

  useEffect(() => {
    if (!quizId) {
      setError('Quiz not found.')
      setLoading(false)
      return
    }

    let cancelled = false

    async function load() {
      setLoading(true)
      setError('')

      try {
        let activeAttemptId = attemptId

        if (!activeAttemptId) {
          const attempt = await startQuizAttempt(quizId!)
          activeAttemptId = attempt.attemptId

          if (cancelled) return

          navigate(
            `/question/${quizId}?attempt=${activeAttemptId}`,
            { replace: true },
          )
        }

        const data = await fetchCurrentQuestion(
          quizId!,
          activeAttemptId!,
        )

        if (!cancelled) {
          setQuestion(data)
          setSelected(null)
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'The question could not be loaded.',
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
  }, [quizId, attemptId, navigate])

  async function handleSubmit() {
    if (
      selected === null ||
      !quizId ||
      !attemptId ||
      submitting
    ) {
      return
    }

    setSubmitting(true)
    setError('')

    try {
      await submitQuizAnswer(quizId, attemptId, selected)

      navigate(
        `/feedback/${attemptId}?quizId=${quizId}`,
      )
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Your answer could not be submitted.',
      )
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <Box sx={{ minHeight: 360, display: 'grid', placeItems: 'center' }}>
        <CircularProgress />
      </Box>
    )
  }

  if (error && !question) {
    return (
      <Stack spacing={2} sx={{ py: 8, alignItems: 'center' }}>
        <Typography component="h1" variant="h5">
          Quiz unavailable
        </Typography>
        <Typography color="text.secondary">{error}</Typography>
        <Button
          variant="contained"
          onClick={() => navigate('/home')}
        >
          Back to quizzes
        </Button>
      </Stack>
    )
  }

  if (!question || !quizId || !attemptId) return null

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
                justifyContent: 'space-between'
              }}
        >
          <Button
            color="inherit"
            onClick={() => setLeaveOpen(true)}
            sx={{
              minWidth: 0,
              px: 0,
              fontWeight: 700,
              textTransform: 'none',
            }}
          >
            ← Leave quiz
          </Button>

          <Typography sx={{ fontWeight: 700, fontSize: 14 }}>
            {question.questionNumber} / {question.totalQuestions}
          </Typography>
        </Stack>

        <Box>
          <LinearProgress
            variant="determinate"
            value={question.progress}
            sx={{
              height: 10,
              borderRadius: 99,
              bgcolor: '#e5e1dc',
              '& .MuiLinearProgress-bar': {
                borderRadius: 99,
                bgcolor: 'primary.main',
              },
            }}
          />
        </Box>

        <Stack spacing={1}>
          <Typography
            sx={{
              color: 'primary.main',
              fontWeight: 800,
              fontSize: 14,
              textTransform: 'uppercase',
              letterSpacing: '.06em',
            }}
          >
            {question.topic}
          </Typography>

          <Typography
            component="h1"
            sx={{
              fontSize: { xs: 30, sm: 38, md: 48 },
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: '-.03em',
            }}
          >
            {question.question.text}
          </Typography>

          <Typography color="text.secondary" sx={{ fontSize: 16 }}>
            Choose the correct answer.
          </Typography>
        </Stack>

        <Stack spacing={1.5}>
          {question.question.answers.map((answer, index) => {
            const isSelected = selected === index

            return (
              <Button
                key={`${index}-${answer}`}
                variant="outlined"
                fullWidth
                onClick={() => setSelected(index)}
                aria-pressed={isSelected}
                sx={{
                  justifyContent: 'flex-start',
                  textAlign: 'left',
                  textTransform: 'none',
                  minHeight: { xs: 64, md: 76 },
                  px: { xs: 2, md: 3 },
                  py: 1.5,
                  borderRadius: '12px',
                  borderWidth: isSelected ? 2 : 1.5,
                  borderColor: isSelected ? 'primary.main' : 'text.primary',
                  bgcolor: isSelected ? '#eef0ff' : 'background.paper',
                  color: 'text.primary',
                  '&:hover': {
                    borderWidth: 2,
                    borderColor: 'primary.main',
                    bgcolor: '#eef0ff',
                  },
                }}
              >
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{ width: '100%',
                    alignItems: 'center'
                   }}
                >
                  <Box
                    sx={{
                      width: 34,
                      height: 34,
                      flexShrink: 0,
                      borderRadius: '50%',
                      border: '1.5px solid',
                      borderColor: isSelected ? 'primary.main' : 'text.primary',
                      bgcolor: isSelected ? 'primary.main' : 'transparent',
                      color: isSelected ? '#fff' : 'text.primary',
                      display: 'grid',
                      placeItems: 'center',
                      fontWeight: 800,
                    }}
                  >
                    {String.fromCharCode(65 + index)}
                  </Box>

                  <Typography
                    sx={{
                      fontWeight: 650,
                      fontSize: { xs: 15, md: 17 },
                      whiteSpace: 'normal',
                    }}
                  >
                    {answer}
                  </Typography>
                </Stack>
              </Button>
            )
          })}
        </Stack>

        {error && (
          <Typography color="error" role="alert">
            {error}
          </Typography>
        )}

        <Button
          variant="contained"
          fullWidth
          disabled={selected === null || submitting}
          onClick={handleSubmit}
          sx={{
            minHeight: 54,
            borderRadius: '10px',
            fontSize: 16,
            fontWeight: 800,
          }}
        >
          {submitting ? 'Checking answer…' : 'Check answer'}
        </Button>
      </Stack>

      <Dialog
        open={leaveOpen}
        onClose={() => setLeaveOpen(false)}
        fullWidth
        maxWidth="xs"
        slotProps={{
          paper: {
            sx: {
              borderRadius: '16px',
              p: { xs: 1, md: 2 },
          },
        },
        }}
      >
        <DialogTitle
          sx={{
            fontWeight: 900,
            fontSize: 26,
            letterSpacing: '-.02em',
          }}
        >
          Leave this quiz?
        </DialogTitle>

        <DialogContent>
          <Typography color="text.secondary" sx={{ lineHeight: 1.6 }}>
            Your progress in this attempt will not be counted as a
            completed score. Are you sure you want to leave?
          </Typography>
        </DialogContent>

        <DialogActions
          sx={{
            p: 2,
            pt: 1,
            display: 'flex',
            flexDirection: { xs: 'column-reverse', sm: 'row' },
            gap: 1,
            '& > :not(style) ~ :not(style)': { ml: 0 },
          }}
        >
          <Button
            fullWidth
            variant="outlined"
            color="inherit"
            onClick={() => setLeaveOpen(false)}
            sx={{ minHeight: 48, fontWeight: 700 }}
          >
            Stay in quiz
          </Button>

          <Button
            fullWidth
            variant="contained"
            onClick={() => navigate(`/quiz/${quizId}`)}
            sx={{ minHeight: 48, fontWeight: 700 }}
          >
            Leave quiz
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
