import type { GameStatus } from '../types/game'
import './StatusBadge.css'

interface StatusBadgeProps {
  status: GameStatus
}

const statusLabels: Record<GameStatus, string> = {
  playing: 'Playing',
  completed: 'Completed',
  wishlist: 'Wishlist',
}

function StatusBadge({ status }: StatusBadgeProps) {
  return <span className="game-status" data-status={status}>{statusLabels[status]}</span>
}

export default StatusBadge
