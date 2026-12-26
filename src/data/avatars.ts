import beats from '../assets/avatars/beats.jpg'
import chill from '../assets/avatars/chill.jpg'
import cozy from '../assets/avatars/cozy.jpg'
import curls from '../assets/avatars/curls.jpg'
import peace from '../assets/avatars/peace.jpg'
import varsity from '../assets/avatars/varsity.jpg'

// Same ids as AVATARS in server/users.ts
export type AvatarId = 'beats' | 'cozy' | 'peace' | 'varsity' | 'chill' | 'curls'

export interface Avatar {
  id: AvatarId
  name: string
  image: string
}

export const AVATARS: Avatar[] = [
  { id: 'beats', name: 'Beats', image: beats },
  { id: 'cozy', name: 'Cozy', image: cozy },
  { id: 'peace', name: 'Peace', image: peace },
  { id: 'varsity', name: 'Varsity', image: varsity },
  { id: 'chill', name: 'Chill', image: chill },
  { id: 'curls', name: 'Curls', image: curls },
]