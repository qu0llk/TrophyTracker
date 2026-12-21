import React, { useState } from "react"
import { createRoot } from "react-dom/client"
import Cover from "./Cover"
import GamePage from "./GamePage"
import ThemeSwitch from "./ThemeSwitch"

// Номер игры в Steam нужен для загрузки обложки.
const games = [
  { id: 1245620, title: "Elden Ring", year: 2022 },
  { id: 814380, title: "Sekiro: Shadows Die Twice", year: 2019 },
  { id: 1627720, title: "Lies of P", year: 2023 },
  { id: 1808500, title: "ARC Raiders", year: 2025 },
  { id: 292030, title: "The Witcher 3: Wild Hunt", year: 2015 },
  { id: 2531310, title: "The Last of Us Part II", year: 2020 }
]

// Ссылка вида ?game=1245620 открывает конкретную игру даже после перезагрузки.
const params = new URLSearchParams(window.location.search)
const gameId = Number(params.get("game"))
const selectedGame = games.find(game => game.id === gameId)
const onlySaved = params.has("saved")

function Catalog() {
  const [search, setSearch] = useState("")
  const [saved, setSaved] = useState(() => {
    return JSON.parse(localStorage.getItem("myGames") || "[]")
  })

  function toggleGame(id) {
    let next
    if (saved.includes(id)) {
      next = saved.filter(gameId => gameId !== id)
    } else {
      next = [...saved, id]
    }

    setSaved(next)
    localStorage.setItem("myGames", JSON.stringify(next))
  }

  // Сначала проверяем закладки, затем ищем часть названия без учёта регистра.
  const query = search.trim().toLowerCase()
  const visibleGames = games.filter(game => {
    if (onlySaved && !saved.includes(game.id)) return false
    return game.title.toLowerCase().includes(query)
  })

  return (
    <main>
      <nav>
        <a href="./" aria-current={!onlySaved}>Каталог игр</a>
        <a href="?saved" aria-current={onlySaved}>Мои игры · {saved.length}</a>
        <ThemeSwitch />
      </nav>

      <input type="search" placeholder="Поиск по названию" aria-label="Поиск по названию"
        value={search} onChange={event => setSearch(event.target.value)} />

      <section className="games">
        {visibleGames.map(game => (
          <article key={game.id}>
            <a href={`?game=${game.id}`}>
              <Cover game={game} />
              <h2>{game.title}</h2>
              <p>{game.year}</p>
            </a>
            <button aria-pressed={saved.includes(game.id)}
              aria-label={`Закладка для ${game.title}`} onClick={() => toggleGame(game.id)}>
              <svg width="20" height="24" viewBox="0 0 20 24" aria-hidden="true">
                <path d="M3 2 H17 V21 L10 16 L3 21 Z" />
              </svg>
            </button>
          </article>
        ))}
      </section>

      {visibleGames.length === 0 && (
        <p>{onlySaved && saved.length === 0 ? "Добавь игры из каталога, нажав на закладку." : "Игры не найдены"}</p>
      )}
    </main>
  )
}

const root = createRoot(document.getElementById("root"))
if (selectedGame) {
  document.title = "TrophyTracker — " + selectedGame.title
  root.render(<GamePage game={selectedGame} />)
} else {
  if (onlySaved) document.title = "TrophyTracker — Мои игры"
  root.render(<Catalog />)
}
