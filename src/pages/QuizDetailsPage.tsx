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

const QUIZ_CONTENT: Record<
  string,
  { heading: string; description: string }
> = {
  'web-fundamentals': {
    heading: 'HTML & CSS Basics',
    description:
      'Practice semantic HTML, selectors and the box model.',
  },
}

type PageState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'done'; quiz: QuizSummary | null }

export default function QuizDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const [state, setState] = useState<PageState>({
    status: 'loading',
  })

  useEffect(() => {
    let ignore = false

    fetchQuizzes()
      .then((quizzes) => {
        if (ignore) return

        const quiz = quizzes.find((item) => item.id === id) ?? null
        setState({ status: 'done', quiz })
      })
      .catch(() => {
        if (!ignore) setState({ status: 'error' })
      })

    return () => {
      ignore = true
    }
  }, [id])

  if (state.status === 'loading') {
    return (
      <Box sx={{ flex: 1, display: 'grid', placeItems: 'center' }}>
        <CircularProgress />
      </Box>
    )
  }

  if (state.status === 'error') {
    return (
      <Stack spacing={2} sx={{ alignItems: 'center', py: 8 }}>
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
      <Stack spacing={2} sx={{ alignItems: 'center', py: 8 }}>
        <Typography variant="h2">Quiz not found</Typography>
        <Button component={RouterLink} to="/home" variant="contained">
          Back to quizzes
        </Button>
      </Stack>
    )
  }

  const quiz = state.quiz
  const content = QUIZ_CONTENT[quiz.slug]
  const questionCount = quiz.questionCount
  const maxPoints = questionCount * POINTS_PER_QUESTION

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 1440,
        mx: 'auto',
        pt: { xs: 1, md: 2 },
        pb: { xs: 5, md: 11 },
        display: 'flex',
        flexDirection: 'column',
        gap: { xs: 5, md: 8 },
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
          gap: { xs: 4, md: 10 },
        }}
      >
        <Stack spacing={{ xs: 2, md: 3 }}>
          <Link
            component={RouterLink}
            to="/home"
            underline="none"
            sx={{
              color: 'primary.main',
              fontWeight: 700,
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

          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={{ xs: 2, md: 4 }}
            sx={{ alignItems: 'center' }}
          >
            <Stack spacing={2} sx={{ minWidth: 0 }}>
              <Box
                component="span"
                sx={{
                  width: 'fit-content',
                  px: 2,
                  py: 1,
                  bgcolor: COLORS[quiz.color],
                  borderRadius: 999,
                  fontSize: 16,
                  lineHeight: 1.2,
                  fontWeight: 700,
                }}
              >
                {quiz.title}
              </Box>

              <Typography
                component="h1"
                sx={{
                  fontSize: {
                    xs: '2.75rem',
                    md: '4.5rem',
                  },
                  fontWeight: 900,
                  lineHeight: 0.98,
                  letterSpacing: '-0.03em',
                  overflowWrap: 'anywhere',
                }}
              >
                {content?.heading ?? quiz.title}
              </Typography>
            </Stack>

            <Box
              component="img"
              src={ILLUSTRATIONS[quiz.illustration]}
              alt=""
              sx={{
                width: { xs: 200, md: 260 },
                height: 208,
                objectFit: 'contain',
                flexShrink: 0,
              }}
            />
          </Stack>

          <Typography sx={{ fontSize: 18, maxWidth: 600 }}>
            {content?.description ??
              `Test your knowledge of ${quiz.topic.toLowerCase()} with this quiz.`}
          </Typography>

          <Box
            sx={{
              width: 'fit-content',
              bgcolor: 'background.paper',
              border: '1.5px solid',
              borderColor: 'text.primary',
              borderRadius: 999,
              px: 2,
              py: 1,
              fontSize: 16,
              fontWeight: 700,
            }}
          >
            {questionCount} questions · {maxPoints} pts max
          </Box>
        </Stack>

        {/* Latest score */}
        <Box
          sx={{
            bgcolor: 'background.paper',
            border: '1.5px solid',
            borderColor: 'text.primary',
            borderRadius: 3,
            p: { xs: 2.5, md: 3 },
            boxShadow: `10px 10px 0 ${COLORS[quiz.color]}`,
          }}
        >
          <Typography sx={{ fontSize: 20, fontWeight: 700, mb: 2 }}>
            Latest score
          </Typography>

          <Typography
            sx={{
              fontSize: 18,
              fontWeight: 800,
              lineHeight: 1.2,
              mb: 2,
            }}
          >
            <Box
              component="span"
              sx={{
                color: 'primary.main',
                fontSize: 44,
                fontWeight: 900,
                mr: 1,
              }}
            >
              —
            </Box>
            / {maxPoints} pts
          </Typography>

          <Box
            sx={{
              height: 12,
              border: '1.5px solid',
              borderColor: 'text.primary',
              borderRadius: 999,
              mb: 2,
            }}
          />

          <Button
            component={RouterLink}
            to={`/question/${quiz.id}`}
            variant="contained"
            fullWidth
          >
            Start quiz
          </Button>

          <Typography
            sx={{
              color: 'text.secondary',
              fontSize: 14,
              textAlign: 'center',
              mt: 1.5,
            }}
          >
            Your score will appear here after your first attempt.
          </Typography>
        </Box>
      </Box>

      {/* How it works */}
      <Stack spacing={2}>
        <Typography
          component="h2"
          sx={{
            fontSize: 32,
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: '-0.015em',
          }}
        >
          How it works
        </Typography>

        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={{ xs: 1.5, md: 7 }}
          sx={{ flexWrap: 'wrap' }}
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
              sx={{ alignItems: 'center' }}
            >
              <Box
                sx={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  bgcolor: 'primary.main',
                  flexShrink: 0,
                }}
              />
              <Typography sx={{ fontSize: 18 }}>
                {item}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Stack>
    </Box>
  )
}
