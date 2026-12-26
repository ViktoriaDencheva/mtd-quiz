import { Box } from '@mui/material'
import { AVATARS, type AvatarId } from '../data/avatars.ts'

interface UserAvatarProps {
  avatar: AvatarId
  size: number | Record<string, number>
}

export default function UserAvatar({ avatar, size }: UserAvatarProps) {
  const image = AVATARS.find((item) => item.id === avatar)?.image

  return (
    <Box
      component="img"
      src={image}
      alt=""
      sx={{
        width: size,
        height: size,
        borderRadius: '50%',
        border: '2.25px solid',
        borderColor: 'text.primary',
        objectFit: 'cover',
        display: 'block',
      }}
    />
  )
}