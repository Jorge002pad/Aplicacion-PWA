import { useEffect, useLayoutEffect, useState } from 'react'

export type ThemeMode = 'light' | 'dark'
export type ThemeAccent = 'forest' | 'purple' | 'blue' | 'amber'

type ThemePreferences = {
  theme: ThemeMode
  accent: ThemeAccent
}

const STORAGE_KEY = 'pendientes.preferences.v1'
const DEFAULT_PREFERENCES: ThemePreferences = { theme: 'light', accent: 'forest' }

function isThemeMode(value: unknown): value is ThemeMode {
  return value === 'light' || value === 'dark'
}

function isThemeAccent(value: unknown): value is ThemeAccent {
  return value === 'forest' || value === 'purple' || value === 'blue' || value === 'amber'
}

function readPreferences(): ThemePreferences {
  try {
    const storedValue = window.localStorage.getItem(STORAGE_KEY)
    if (!storedValue) return DEFAULT_PREFERENCES

    const parsed: unknown = JSON.parse(storedValue)
    if (typeof parsed !== 'object' || parsed === null) return DEFAULT_PREFERENCES

    const values = parsed as Record<string, unknown>
    return {
      theme: isThemeMode(values.theme) ? values.theme : DEFAULT_PREFERENCES.theme,
      accent: isThemeAccent(values.accent) ? values.accent : DEFAULT_PREFERENCES.accent,
    }
  } catch {
    return DEFAULT_PREFERENCES
  }
}

export function useThemePreferences() {
  const [preferences, setPreferences] = useState<ThemePreferences>(readPreferences)
  const { theme, accent } = preferences

  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    root.dataset.accent = accent

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences))
    } catch {
      // The selected appearance still applies for the current session.
    }
  }, [preferences, theme, accent])

  useEffect(() => {
    const themeColor = theme === 'dark' ? '#121316' : '#F7F6F2'
    document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute('content', themeColor)
  }, [theme])

  function toggleTheme() {
    setPreferences((current) => ({
      ...current,
      theme: current.theme === 'light' ? 'dark' : 'light',
    }))
  }

  function setAccent(nextAccent: ThemeAccent) {
    setPreferences((current) => ({ ...current, accent: nextAccent }))
  }

  return { theme, accent, toggleTheme, setAccent }
}
