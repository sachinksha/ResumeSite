import { ref, watchEffect } from 'vue'

export type Theme = 'light' | 'dark'

const KEY = 'resume-theme'

function initialTheme(): Theme {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // Storage blocked: fall back to the system setting.
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const theme = ref<Theme>(initialTheme())

watchEffect(() => {
  document.documentElement.setAttribute('data-theme', theme.value)
})

/** Light or dark, remembered in this browser; starts from the system setting. */
export function useTheme() {
  function toggle(): void {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
    try {
      localStorage.setItem(KEY, theme.value)
    } catch {
      // Not remembered; it still switches.
    }
  }
  return { theme, toggle }
}
