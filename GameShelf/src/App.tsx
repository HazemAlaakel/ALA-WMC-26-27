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
      <header className="shelf-header">
        <h1>GameShelf</h1>
        <p>My game collection</p>
        <p>See what I’m playing, what I’ve finished, and what’s next.</p>
      </header>

      <section className="shelf-section" aria-labelledby="playing">
        <h2 id="playing">Currently playing</h2>
        <div className="game-grid">
          <article className="game-card">
            <h3>Elden Ring</h3>
            <p>Action RPG · PC</p>
            <span className="status status-playing">Playing</span>
            <p className="playtime">42 hours played</p>
          </article>
          <article className="game-card">
            <h3>Minecraft</h3>
            <p>Sandbox · PC</p>
            <span className="status status-playing">Playing</span>
            <p className="playtime">128 hours played</p>
          </article>
        </div>
      </section>

      <section className="shelf-section" aria-labelledby="completed">
        <h2 id="completed">Completed</h2>
        <div className="game-grid">
          <article className="game-card">
            <h3>Hades</h3>
            <p>Roguelike · PC</p>
            <span className="status status-completed">Completed</span>
            <p className="playtime">36 hours played</p>
          </article>
          <article className="game-card">
            <h3>Portal 2</h3>
            <p>Puzzle · PC</p>
            <span className="status status-completed">Completed</span>
            <p className="playtime">12 hours played</p>
          </article>
        </div>
      </section>

      <section className="shelf-section" aria-labelledby="wishlist">
        <h2 id="wishlist">Wishlist</h2>
        <div className="game-grid">
          <article className="game-card">
            <h3>Hollow Knight</h3>
            <p>Metroidvania · PC</p>
            <span className="status status-wishlist">Wishlist</span>
          </article>
          <article className="game-card">
            <h3>Stardew Valley</h3>
            <p>Farming sim · PC</p>
            <span className="status status-wishlist">Wishlist</span>
          </article>
        </div>
      </section>
    </main>
  )
}

export default App
