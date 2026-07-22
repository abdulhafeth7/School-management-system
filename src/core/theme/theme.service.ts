import { DEFAULT_THEME, THEME_STORAGE_KEY } from './theme.constants'
import type { Theme } from './theme.types'

class ThemeService {
  private theme: Theme = DEFAULT_THEME

  initialize() {
    const saved = localStorage.getItem(THEME_STORAGE_KEY) as Theme | null

    this.theme = saved ?? DEFAULT_THEME

    this.apply(this.theme)
  }

  getTheme() {
    return this.theme
  }

  setTheme(theme: Theme) {
    this.theme = theme

    localStorage.setItem(THEME_STORAGE_KEY, theme)

    this.apply(theme)
  }

  private apply(theme: Theme) {
    const root = document.documentElement

    if (theme === 'system') {
      const dark = window.matchMedia('(prefers-color-scheme: dark)').matches

      root.dataset.theme = dark ? 'dark' : 'light'
      return
    }

    root.dataset.theme = theme
  }
}

export const themeService = new ThemeService()
