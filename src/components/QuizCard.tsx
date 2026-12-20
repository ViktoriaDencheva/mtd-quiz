import { Box, Button, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import type { QuizColor, QuizIllustration, QuizSummary } from '../api/quizzes.ts'
import algorithm from '../assets/quizzes/algorithm.png'
import code from '../assets/quizzes/code.png'
import design from '../assets/quizzes/design.png'
import media from '../assets/quizzes/media.png'
import motion from '../assets/quizzes/motion.png'
import web from '../assets/quizzes/web.png'

export const POINTS_PER_QUESTION = 10

const COLORS: Record<QuizColor, string> = {
  peach: '#ffe1d2',
  lime: 'secondary.main',
  lavender: '#e4d7ff',
}

const ILLUSTRATIONS: Record<QuizIllustration, string> = { web, design, media, motion, algorithm, code }

export default function QuizCard({ quiz }: { quiz: QuizSummary }) {
  return (
    <Box
      component="article"
      sx={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        height: { xs: 220, md: 280 },
        p: 2.5,
        overflow: 'hidden',
        bgcolor: COLORS[quiz.color],
        border: '1.5px solid',
        borderColor: 'text.primary',
        borderRadius: 3,
      }}
    >
      <Box sx={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 0.75 }}>
        <Box
          component="span"
          sx={{
            px: 1.25,
            py: 0.5,
            bgcolor: 'background.paper',
            border: '1px solid',
            borderColor: 'text.primary',
            borderRadius: 999,
            fontSize: '0.75rem',
            fontWeight: 600,
          }}
        >
          {quiz.topic}
        </Box>
        <Typography
          variant="h3"
          component="h3"
          sx={{ fontSize: '1.5rem', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.01em', maxWidth: 220 }}
        >
          {quiz.title}
        </Typography>
        <Typography sx={{ fontSize: '0.875rem' }}>
          {quiz.questionCount} questions · {quiz.questionCount * POINTS_PER_QUESTION} pts
        </Typography>
      </Box>

      <Button
        component={RouterLink}
        to={`/quiz/${quiz.id}`}
        variant="contained"
        aria-label={`Start quiz ${quiz.title}`}
        sx={{ position: 'relative', zIndex: 1 }}
      >
        Start quiz
      </Button>

      <Box
        component="img"
        src={ILLUSTRATIONS[quiz.illustration]}
        alt=""
        sx={{ position: 'absolute', right: 6, bottom: 6, width: 180, height: 150, objectFit: 'contain' }}
      />
    </Box>
  )
}
