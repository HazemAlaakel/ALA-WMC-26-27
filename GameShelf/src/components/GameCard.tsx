import StatusBadge from './StatusBadge'
import type { Game } from '../types/game'
import './GameCard.css'

interface GameCardProps {
  game: Game
}

function GamePlaytime({ hoursPlayed }: { hoursPlayed?: number }) {
  if (hoursPlayed === undefined) return null

  return <p className="playtime">{hoursPlayed} hours played</p>
}

function GameCard({ game }: GameCardProps) {
  return (
    <article className="game-card">
      <h3>{game.title}</h3>
      <p>{game.genre} · {game.platform}</p>
      <StatusBadge status={game.status} />
      <GamePlaytime hoursPlayed={game.hoursPlayed} />
    </article>
  )
}

export default GameCard
