import { Box } from '@mui/material'
import type { User } from '../api/auth.ts'
import UserAvatar from './UserAvatar.tsx'

// The user's avatar, or the first letter of the name if no avatar is chosen yet
export default function AccountAvatar({ user, size }: { user: User; size: number }) {
  if (user.avatar) {
    return <UserAvatar avatar={user.avatar} size={size} />
  }

  return (
    <Box
      aria-hidden
      sx={{
        width: size,
        height: size,
        borderRadius: '50%',
        border: '1.5px solid',
        borderColor: 'text.primary',
        bgcolor: '#e4d7ff',
        display: 'grid',
        placeItems: 'center',
        fontWeight: 800,
        fontSize: size * 0.45,
        textTransform: 'uppercase',
      }}
    >
      {user.username.charAt(0)}
    </Box>
  )
}