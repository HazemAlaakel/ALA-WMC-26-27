import './GameCard.css'

type GameCardProps = {
  title: string
  genre: string
  platform: string
  status: string
  hoursPlayed?: number
}

function GameCard(props: GameCardProps) {
  return (
    <article className="game-card">
      <h3>{props.title}</h3>
      <p>{props.genre} · {props.platform}</p>
      <span className="status" data-status={props.status}>{props.status}</span>
      {props.hoursPlayed !== undefined && (
        <p className="playtime">{props.hoursPlayed} hours played</p>
      )}
    </article>
  )
}

export default GameCard
