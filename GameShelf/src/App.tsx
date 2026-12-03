import GameSection from './components/GameSection'
import ShelfHeader from './components/ShelfHeader'
import { games } from './data/games'
import './App.css'

// JSX und HTML
// 1. CSS-Klasse: JSX `<div className="card">`, HTML `<div class="card">`.
// 2. Label: JSX `<label htmlFor="title">`, HTML `<label for="title">`.
// 3. Leere Elemente: JSX `<br />`, HTML `<br>`.
// 4. Kommentare: JSX `{/* Hinweis */}`, HTML `<!-- Hinweis -->`.
// 5. Ausdrücke: JSX `<p>{2 + 3}</p>` zeigt 5 an. HTML zeigt die Klammern als Text.

function App() {
  const sortedGames = [...games].sort((a, b) => a.title.localeCompare(b.title))
  const playing = sortedGames.filter(game => game.status === 'playing')
  const completed = sortedGames.filter(game => game.status === 'completed')
  const wishlist = sortedGames.filter(game => game.status === 'wishlist')

  return (
    <main className="shelf">
      <ShelfHeader title="GameShelf" subtitle="My game collection">
        <p>See what I’m playing, what I’ve finished, and what’s next.</p>
      </ShelfHeader>

      <GameSection id="playing" title="Currently playing" games={playing} />
      <GameSection id="completed" title="Completed" games={completed} />
      <GameSection
        id="wishlist"
        title="Wishlist"
        games={wishlist}
        emptyMessage="No games on your wishlist yet."
      />
    </main>
  )
}

export default App
