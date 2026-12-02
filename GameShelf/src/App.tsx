import GameCard from './components/GameCard'
import ShelfHeader from './components/ShelfHeader'
import './App.css'

// JSX und HTML
// 1. CSS-Klasse: JSX `<div className="card">`, HTML `<div class="card">`.
// 2. Label: JSX `<label htmlFor="title">`, HTML `<label for="title">`.
// 3. Leere Elemente: JSX `<br />`, HTML `<br>`.
// 4. Kommentare: JSX `{/* Hinweis */}`, HTML `<!-- Hinweis -->`.
// 5. Ausdrücke: JSX `<p>{2 + 3}</p>` zeigt 5 an. HTML zeigt die Klammern als Text.

function App() {
  return (
    <main className="shelf">
      <ShelfHeader
        title="GameShelf"
        subtitle="My game collection"
        description="See what I’m playing, what I’ve finished, and what’s next."
      />

      <section className="shelf-section" aria-labelledby="playing">
        <h2 id="playing">Currently playing</h2>
        <div className="game-grid">
          <GameCard
            title="Elden Ring"
            genre="Action RPG"
            platform="PC"
            status="Playing"
            hoursPlayed={42}
          />
          <GameCard
            title="Minecraft"
            genre="Sandbox"
            platform="PC"
            status="Playing"
            hoursPlayed={128}
          />
        </div>
      </section>

      <section className="shelf-section" aria-labelledby="completed">
        <h2 id="completed">Completed</h2>
        <div className="game-grid">
          <GameCard
            title="Hades"
            genre="Roguelike"
            platform="PC"
            status="Completed"
            hoursPlayed={36}
          />
          <GameCard
            title="Portal 2"
            genre="Puzzle"
            platform="PC"
            status="Completed"
            hoursPlayed={12}
          />
        </div>
      </section>

      <section className="shelf-section" aria-labelledby="wishlist">
        <h2 id="wishlist">Wishlist</h2>
        <div className="game-grid">
          <GameCard
            title="Hollow Knight"
            genre="Metroidvania"
            platform="PC"
            status="Wishlist"
          />
          <GameCard
            title="Stardew Valley"
            genre="Farming sim"
            platform="PC"
            status="Wishlist"
          />
        </div>
      </section>
    </main>
  )
}

export default App
