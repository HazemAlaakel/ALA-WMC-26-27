import './EmptyState.css'

interface EmptyStateProps {
  message?: string
}

function EmptyState({ message = 'No games in this section yet.' }: EmptyStateProps) {
  return <p className="empty-state">{message}</p>
}

export default EmptyState
