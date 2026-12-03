import type { Game } from '../types/game'

export const games: Game[] = [
  { id: 1, title: 'Elden Ring', genre: 'Action RPG', platform: 'PC', status: 'playing', hoursPlayed: 42 },
  { id: 2, title: 'Minecraft', genre: 'Sandbox', platform: 'PC', status: 'playing', hoursPlayed: 128 },
  { id: 3, title: 'Hades', genre: 'Roguelike', platform: 'PC', status: 'completed', hoursPlayed: 36 },
  { id: 4, title: 'Portal 2', genre: 'Puzzle', platform: 'PC', status: 'completed', hoursPlayed: 12 },
  { id: 5, title: 'Hollow Knight', genre: 'Metroidvania', platform: 'PC', status: 'wishlist' },
  { id: 6, title: 'Stardew Valley', genre: 'Farming sim', platform: 'PC', status: 'wishlist' },
]
