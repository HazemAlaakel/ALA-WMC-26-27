import EmptyState from './EmptyState'
import GameCard from './GameCard'
import type { Game } from '../types/game'
import './GameSection.css'

interface GameSectionProps {
  id: string
  title: string
  games: Game[]
  emptyMessage?: string
}

function GameSection({ id, title, games, emptyMessage }: GameSectionProps) {
  return (
    <section className="shelf-section" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      {games.length === 0 ? (
        <EmptyState message={emptyMessage} />
      ) : (
        <div className="game-grid">
          {games.map(game => <GameCard key={game.id} game={game} />)}
        </div>
      )}
    </section>
  )
}

export default GameSection
