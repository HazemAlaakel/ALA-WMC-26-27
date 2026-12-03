export type GameStatus = 'playing' | 'completed' | 'wishlist'

export interface Game {
  id: number
  title: string
  genre: string
  platform: string
  status: GameStatus
  hoursPlayed?: number
}
