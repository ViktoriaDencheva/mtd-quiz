import { Box, Container, Typography } from '@mui/material'

// Bottom bar like in the Home design in Figma
export default function Footer() {
  return (
    <Box component="footer" sx={{ borderTop: '1.5px solid', borderColor: 'text.primary', py: 4 }}>
      <Container
        sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: 1 }}
      >
        <Typography sx={{ fontWeight: 700 }}>MTD Quiz</Typography>
        <Typography sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
          Hypermedia project · FH OÖ Hagenberg · 2026
        </Typography>
      </Container>
    </Box>
  )
}
