import type { Status } from './types'

// En gemensam källa för statusens texter.
// Används av filtret, spelkorten och detaljsidan så att texterna alltid är samma.
export const statusLabels: Record<Status, string> = {
  want: 'Want to Play',
  playing: 'Currently Playing',
  completed: 'Completed',
  dropped: 'Dropped',
}