import { useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

const THEME_KEY = 'theme-preference'

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(() => {
    try {
      const storedTheme = localStorage.getItem(THEME_KEY)
      if (storedTheme === 'light' || storedTheme === 'dark') return storedTheme
    } catch (e) {
      /* ignore */
    }

    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }

    return 'light'
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = (e: MediaQueryListEvent | MediaQueryList) => {
      try {
        const storedNow = localStorage.getItem(THEME_KEY)
        // Only follow system if user hasn't explicitly chosen a theme
        if (storedNow !== 'light' && storedNow !== 'dark') {
          const matches = 'matches' in e ? e.matches : (media.matches ?? false)
          setThemeState(matches ? 'dark' : 'light')
        }
      } catch (e) {
        /* ignore */
      }
    }

    if (media.addEventListener) media.addEventListener('change', handler as EventListener)
    else media.addListener(handler as unknown as (this: MediaQueryList, ev: any) => any)

    return () => {
      if (media.removeEventListener) media.removeEventListener('change', handler as EventListener)
      else media.removeListener(handler as unknown as (this: MediaQueryList, ev: any) => any)
    }
  }, [])

  const setTheme = (value: Theme) => {
    try {
      localStorage.setItem(THEME_KEY, value)
    } catch (e) {
      /* ignore */
    }
    setThemeState(value)
  }

  const clearPreference = () => {
    try {
      localStorage.removeItem(THEME_KEY)
    } catch (e) {
      /* ignore */
    }

    if (typeof window !== 'undefined' && window.matchMedia) {
      setThemeState(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    } else {
      setThemeState('light')
    }
  }

  const isAuto = (() => {
    try {
      const prefStored = localStorage.getItem(THEME_KEY)
      return !(prefStored === 'light' || prefStored === 'dark')
    } catch (e) {
      return true
    }
  })()

  return { theme, setTheme, clearPreference, isAuto }
}
