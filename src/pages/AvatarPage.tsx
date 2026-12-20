import { Alert, Box, Button, FormHelperText, Stack, Typography } from '@mui/material'
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { ApiError } from '../api/auth.ts'
import UserAvatar from '../components/UserAvatar.tsx'
import { useUser } from '../context/useUser.ts'
import { AVATARS, type AvatarId } from '../data/avatars.ts'

export default function AvatarPage() {
  const { user, chooseAvatar } = useUser()
  const navigate = useNavigate()
  const [selected, setSelected] = useState<AvatarId | null>(user?.avatar ?? null)
  const [showMissing, setShowMissing] = useState(false)
  const [serverError, setServerError] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!selected) {
      setShowMissing(true)
      return
    }

    setServerError('')
    setIsSaving(true)
    try {
      await chooseAvatar(selected)
      navigate('/home')
    } catch (err) {
      setServerError(err instanceof ApiError ? err.message : 'Something went wrong. Please try again.')
      setIsSaving(false)
    }
  }

  return (
    <Box
      component="form"
      noValidate
      onSubmit={handleSubmit}
      sx={{ maxWidth: 960, mx: 'auto', py: { xs: 1, md: 6 } }}
    >
      <Box component="fieldset" sx={{ border: 0, p: 0, m: 0, minWidth: 0 }} aria-describedby="avatar-hint">
        <Typography
          component="legend"
          variant="h1"
          sx={{ p: 0, fontSize: { md: '2.5rem' }, letterSpacing: '-0.015em', mb: 1 }}
        >
          Choose your avatar.
        </Typography>
        <Typography id="avatar-hint" sx={{ color: 'text.secondary', maxWidth: 520 }}>
          It is shown next to your name on the leaderboard. You can change it later.
        </Typography>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)', md: 'repeat(6, 1fr)' },
            gap: 2,
            mt: { xs: 3.5, md: 5 },
          }}
        >
          {AVATARS.map((avatar) => {
            const isSelected = avatar.id === selected
            return (
              <Box
                component="label"
                key={avatar.id}
                sx={{
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 1.5,
                  px: 1.5,
                  py: 2.5,
                  cursor: 'pointer',
                  borderRadius: 3,
                  bgcolor: isSelected ? '#e4d7ff' : 'background.paper',
                  border: '1.5px solid',
                  borderColor: isSelected ? 'primary.main' : 'text.primary',
                  outline: isSelected ? '1px solid' : 'none',
                  outlineColor: 'primary.main',
                  '&:hover': { bgcolor: isSelected ? '#e4d7ff' : '#f0ebff' },
                  '&:has(input:focus-visible)': {
                    outline: '3px solid',
                    outlineColor: 'primary.main',
                    outlineOffset: 2,
                  },
                }}
              >
                <Box
                  component="input"
                  type="radio"
                  name="avatar"
                  value={avatar.id}
                  checked={isSelected}
                  onChange={() => {
                    setSelected(avatar.id)
                    setShowMissing(false)
                  }}
                  sx={{ position: 'absolute', top: 0, left: 0, opacity: 0, width: 1, height: 1, m: 0 }}
                />
                <UserAvatar avatar={avatar.id} size={{ xs: 72, md: 88 }} />
                <Typography sx={{ fontWeight: 700 }}>{avatar.name}</Typography>
              </Box>
            )
          })}
        </Box>
      </Box>

      {showMissing && (
        <FormHelperText error sx={{ mt: 2, fontSize: '1rem' }}>
          Pick one of the avatars to continue.
        </FormHelperText>
      )}
      {serverError && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {serverError}
        </Alert>
      )}

      <Stack direction="row" sx={{ justifyContent: 'flex-end', mt: { xs: 3.5, md: 4 } }}>
        <Button
          type="submit"
          variant="contained"
          disabled={isSaving}
          sx={{ width: { xs: '100%', md: 'auto' } }}
        >
          {isSaving ? 'Saving…' : 'Continue'}
        </Button>
      </Stack>
    </Box>
  )
}