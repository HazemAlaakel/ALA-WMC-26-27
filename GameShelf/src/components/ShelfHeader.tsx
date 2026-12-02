import './ShelfHeader.css'

type ShelfHeaderProps = {
  title: string
  subtitle: string
  description: string
}

function ShelfHeader(props: ShelfHeaderProps) {
  return (
    <header className="shelf-header">
      <h1>{props.title}</h1>
      <p>{props.subtitle}</p>
      <p>{props.description}</p>
    </header>
  )
}

export default ShelfHeader
