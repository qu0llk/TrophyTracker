import React, { useEffect, useLayoutEffect, useState } from "react"

const storageKey = "trophyTracker.theme"
const systemLight = window.matchMedia("(prefers-color-scheme: light)")

function readTheme() {
  const saved = localStorage.getItem(storageKey)
  if (saved === "light" || saved === "dark") return saved
  return systemLight.matches ? "light" : "dark"
}

export default function ThemeSwitch() {
  const [theme, setTheme] = useState(readTheme)

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    function refresh() {
      setTheme(readTheme())
    }
    systemLight.addEventListener("change", refresh)
    window.addEventListener("storage", refresh)
    refresh()
    return () => {
      systemLight.removeEventListener("change", refresh)
      window.removeEventListener("storage", refresh)
    }
  }, [])

  function toggle() {
    const next = theme === "light" ? "dark" : "light"
    localStorage.setItem(storageKey, next)
    setTheme(next)
  }

  return (
    <button className="theme-switch" type="button" role="switch"
      aria-label="Светлая тема" aria-checked={theme === "light"}
      title="Светлая тема" onClick={toggle}>
      <span className="theme-track" aria-hidden="true" />
    </button>
  )
}
