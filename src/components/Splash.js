import { useEffect } from 'react'

// The initial HTML owns the splash so it can paint before the JS bundle arrives.
export function useLaunchScreen(ready) {
  useEffect(() => {
    const splash = document.getElementById('launch')
    if (!ready || !splash) return
    const fade = setTimeout(() => splash.classList.add('leaving'), 0)
    const remove = setTimeout(() => splash.remove(), 300)
    return () => {
      clearTimeout(fade)
      clearTimeout(remove)
    }
  }, [ready])
}
