import React, { useState } from "react"
import Cover from "./Cover"
import achievements from "./achievements.json"
import ThemeSwitch from "./ThemeSwitch"

export default function GamePage({ game }) {
  const list = achievements[game.id]
  const key = "progress-" + game.id

  // Храним только названия отмеченных достижений.
  const [done, setDone] = useState(() => {
    return JSON.parse(localStorage.getItem(key) || "[]")
  })

  function toggleAchievement(title) {
    let next
    if (done.includes(title)) {
      next = done.filter(name => name !== title)
    } else {
      next = [...done, title]
    }

    setDone(next)
    localStorage.setItem(key, JSON.stringify(next))
  }

  const percent = Math.round(done.length / list.length * 100)

  return (
    <main className="game">
      <nav>
        <a href="./">Каталог игр</a>
        <a href="?saved">Мои игры</a>
        <ThemeSwitch />
      </nav>

      <header>
        <Cover game={game} />
        <div>
          <h1>{game.title}</h1>
          <p>Получено {done.length} из {list.length}</p>
          <div className="track">
            <div style={{ width: percent + "%" }} />
          </div>
          <strong>{percent}%</strong>
        </div>
      </header>

      <section aria-label="Достижения">
        <h2>Достижения <strong>{done.length}/{list.length}</strong></h2>
        {list.map(item => (
          <label key={item.title}>
            <span>
              <b>{item.title}</b>
              {item.description}
            </span>
            <input type="checkbox" checked={done.includes(item.title)}
              onChange={() => toggleAchievement(item.title)} />
          </label>
        ))}
      </section>
    </main>
  )
}
