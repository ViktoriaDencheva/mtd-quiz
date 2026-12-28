import {
  Box,
  Button,
  CircularProgress,
  Link,
  Stack,
  Typography,
} from '@mui/material'
import { useEffect, useState } from 'react'
import { Link as RouterLink, useParams } from 'react-router-dom'
import {
  fetchQuizzes,
  fetchLatestQuizResult,
  type QuizResult,
  type QuizSummary,
} from '../api/quizzes.ts'
import { POINTS_PER_QUESTION } from '../components/QuizCard.tsx'

import algorithm from '../assets/quizzes/algorithm.png'
import code from '../assets/quizzes/code.png'
import design from '../assets/quizzes/design.png'
import media from '../assets/quizzes/media.png'
import motion from '../assets/quizzes/motion.png'
import web from '../assets/quizzes/web.png'

const ILLUSTRATIONS = {
  web,
  design,
  media,
  motion,
  algorithm,
  code,
}

const COLORS = {
  peach: '#ffe1d2',
  lime: '#ebff74',
  lavender: '#e4d7ff',
}

type PageState =
  | { status: 'loading' }
  | { status: 'error' }
  | {
      status: 'done'
      quiz: QuizSummary | null
      latestResult: QuizResult | null
    }

export default function QuizDetailsPage() {
  const { id } = useParams<{ id: string }>()

  const [state, setState] = useState<PageState>({
    status: 'loading',
  })

  useEffect(() => {
    let ignore = false

    async function loadQuizDetails() {
      try {
        if (!id) {
          if (!ignore) {
            setState({
              status: 'done',
              quiz: null,
              latestResult: null,
            })
          }
          return
        }

        const quizzes = await fetchQuizzes()
        const quiz = quizzes.find((item) => item.id === id) ?? null

        if (!quiz) {
          if (!ignore) {
            setState({
              status: 'done',
              quiz: null,
              latestResult: null,
            })
          }
          return
        }

        const latestResult = await fetchLatestQuizResult(id)

        if (!ignore) {
          setState({
            status: 'done',
            quiz,
            latestResult,
          })
        }
      } catch {
        if (!ignore) {
          setState({ status: 'error' })
        }
      }
    }

    loadQuizDetails()

    return () => {
      ignore = true
    }
  }, [id])

  if (state.status === 'loading') {
    return (
      <Box
        sx={{
          flex: 1,
          display: 'grid',
          placeItems: 'center',
          minHeight: 300,
        }}
      >
        <CircularProgress />
      </Box>
    )
  }

  if (state.status === 'error') {
    return (
      <Stack
        spacing={2}
        sx={{
          alignItems: 'center',
          py: 8,
          textAlign: 'center',
        }}
      >
        <Typography variant="h2">
          Quiz could not be loaded
        </Typography>

        <Typography color="text.secondary">
          Check your connection and try again.
        </Typography>

        <Button
          variant="contained"
          onClick={() => window.location.reload()}
        >
          Try again
        </Button>
      </Stack>
    )
  }

  if (!state.quiz) {
    return (
      <Stack
        spacing={2}
        sx={{
          alignItems: 'center',
          py: 8,
        }}
      >
        <Typography variant="h2">
          Quiz not found
        </Typography>

        <Button
          component={RouterLink}
          to="/home"
          variant="contained"
        >
          Back to quizzes
        </Button>
      </Stack>
    )
  }

  const quiz = state.quiz
  const latestResult = state.latestResult
  const questionCount = quiz.questionCount
  const maxPoints = questionCount * POINTS_PER_QUESTION
  const scorePercentage = latestResult?.percentage ?? 0

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 1440,
        mx: 'auto',

        // Mobile and desktop page spacing
        pt: { xs: 3, md: 2 },
        pb: { xs: 5, md: 11 },
        px: { xs: 2.5, md: 0 },

        display: 'flex',
        flexDirection: 'column',
        gap: { xs: 2, md: 8 },
      }}
    >
      {/* Quiz introduction and score */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            md: 'minmax(0, 1fr) 420px',
          },
          alignItems: 'end',
          gap: { xs: 2, md: 10 },
        }}
      >
        {/* Quiz information */}
        <Stack spacing={{ xs: 2, md: 3 }}>
          {/* Back link */}
          <Link
            component={RouterLink}
            to="/home"
            underline="none"
            sx={{
              color: 'primary.main',
              fontWeight: 700,
              fontSize: 16,
              lineHeight: 1.2,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
              width: 'fit-content',
            }}
          >
            <Box component="span" aria-hidden>
              ←
            </Box>
            All quizzes
          </Link>

          {/* Title and illustration */}
          <Stack
            direction="row"
            spacing={{ xs: 1, md: 4 }}
            sx={{
              alignItems: 'center',
              width: '100%',
              minWidth: 0,
            }}
          >
            {/* Title */}
            <Stack
              spacing={{ xs: 1.25, md: 2 }}
              sx={{
                flex: '1 1 0',
                minWidth: 0,
              }}
            >
              {/* Topic pill */}
              <Box
                component="span"
                sx={{
                  width: 'fit-content',
                  maxWidth: '100%',
                  px: 2,
                  py: 1,
                  bgcolor: COLORS[quiz.color],
                  borderRadius: 999,
                  fontSize: { xs: 14, md: 16 },
                  lineHeight: 1.2,
                  fontWeight: 700,
                }}
              >
                {quiz.topic}
              </Box>

              {/* Quiz title */}
              <Typography
                component="h1"
                sx={{
                  fontSize: {
                    xs: 32,
                    sm: 42,
                    md: 72,
                  },
                  fontWeight: 900,
                  lineHeight: { xs: 1.1, md: 0.98 },
                  letterSpacing: {
                    xs: '-0.015em',
                    md: '-0.03em',
                  },
                  overflowWrap: 'break-word',
                }}
              >
                {quiz.title}
              </Typography>
            </Stack>

            {/* Illustration */}
            <Box
              component="img"
              src={ILLUSTRATIONS[quiz.illustration]}
              alt=""
              sx={{
                width: {
                  xs: 120,
                  sm: 160,
                  md: 260,
                },
                height: {
                  xs: 96,
                  sm: 128,
                  md: 208,
                },
                objectFit: 'contain',
                flexShrink: 0,
              }}
            />
          </Stack>

          {/* Description */}
          <Typography
            sx={{
              fontSize: { xs: 16, md: 18 },
              lineHeight: 1.5,
              maxWidth: 600,
            }}
          >
            {`Test your knowledge of ${quiz.topic.toLowerCase()} with this quiz.`}
          </Typography>

          {/* Question count */}
          <Box
            sx={{
              width: 'fit-content',
              bgcolor: 'background.paper',
              border: '1.5px solid',
              borderColor: 'text.primary',
              borderRadius: 999,
              px: 2,
              py: 1,
              fontSize: { xs: 14, md: 16 },
              lineHeight: 1.2,
              fontWeight: 700,
            }}
          >
            {questionCount} questions · {maxPoints} pts max
          </Box>
        </Stack>

        {/* Latest score card */}
        <Box
          sx={{
            width: '100%',
            bgcolor: 'background.paper',
            border: '1.5px solid',
            borderColor: 'text.primary',
            borderRadius: '12px',

            p: { xs: 2.5, md: 3 },

            boxShadow: `10px 10px 0 ${COLORS[quiz.color]}`,

            display: 'flex',
            flexDirection: 'column',
            gap: { xs: 1.75, md: 2 },
          }}
        >
          <Typography
            sx={{
              fontSize: 20,
              fontWeight: 700,
              lineHeight: 1.2,
              letterSpacing: '-0.005em',
            }}
          >
            Latest score
          </Typography>

          {/* Score */}
          <Stack
            direction="row"
            spacing={1}
            sx={{
              alignItems: 'baseline',
              flexWrap: 'wrap',
            }}
          >
            <Typography
              component="span"
              sx={{
                color: 'primary.main',
                fontSize: 44,
                fontWeight: 900,
                lineHeight: 1,
                letterSpacing: '-0.02em',
              }}
            >
              {latestResult ? latestResult.score : '—'}
            </Typography>

            <Typography
              component="span"
              sx={{
                fontSize: { xs: 28, md: 32 },
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: '-0.015em',
              }}
            >
              / {maxPoints} pts
            </Typography>
          </Stack>

          {/* Progress bar */}
          <Box
            sx={{
              height: 12,
              width: '100%',
              border: '1.5px solid',
              borderColor: 'text.primary',
              borderRadius: 999,
              overflow: 'hidden',
            }}
          >
            <Box
              sx={{
                height: '100%',
                width: `${scorePercentage}%`,
                bgcolor: 'primary.main',
                borderRadius: 999,
                transition: 'width 300ms ease',
              }}
            />
          </Box>

          {/* Start quiz button */}
          <Button
            component={RouterLink}
            to={`/question/${quiz.id}`}
            variant="contained"
            fullWidth
            sx={{
              minHeight: 48,
              fontSize: 16,
              fontWeight: 700,
              borderRadius: '8px',
            }}
          >
            Start quiz
          </Button>

          <Typography
            sx={{
              color: 'text.secondary',
              fontSize: 14,
              lineHeight: 1.45,
              textAlign: 'center',
            }}
          >
            {latestResult
              ? `Your latest completed attempt: ${latestResult.percentage}%.`
              : 'Your score will appear here after your first attempt.'}
          </Typography>
        </Box>
      </Box>

      {/* How it works */}
      <Stack spacing={{ xs: 1.75, md: 2 }}>
        <Typography
          component="h2"
          sx={{
            fontSize: {
              xs: 24,
              md: 32,
            },
            fontWeight: 800,
            lineHeight: {
              xs: 1.15,
              md: 1.1,
            },
            letterSpacing: {
              xs: '-0.01em',
              md: '-0.015em',
            },
          }}
        >
          How it works
        </Typography>

        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={{ xs: 1.25, md: 7 }}
          sx={{
            flexWrap: {
              xs: 'nowrap',
              md: 'wrap',
            },
          }}
        >
          {[
            '10 pts per correct answer',
            'Feedback after each answer',
            'Retake any time — newest score counts',
          ].map((item) => (
            <Stack
              key={item}
              direction="row"
              spacing={1.5}
              sx={{
                alignItems: 'center',
              }}
            >
              {/* Blue dot */}
              <Box
                sx={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  bgcolor: 'primary.main',
                  flexShrink: 0,
                }}
              />

              <Typography
                sx={{
                  fontSize: { xs: 16, md: 18 },
                  lineHeight: 1.5,
                }}
              >
                {item}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Stack>
    </Box>
  )
}
