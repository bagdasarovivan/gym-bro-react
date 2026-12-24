import { useCallback, useEffect, useRef, useState } from 'react'

// Browser ticks can stop when the phone locks. Only use them to refresh the display.
export function useClock(initial, running, direction = -1) {
  const [seconds, display] = useState(initial)
  const clock = useRef({ ms: initial === null ? null : initial * 1000, since: Date.now() })
  const reset = useCallback(value => {
    clock.current = { ms: value === null ? null : value * 1000, since: Date.now() }
    display(value)
  }, [])

  useEffect(() => {
    if (!running) return
    clock.current.since = Date.now()
    const refresh = () => {
      const current = clock.current
      if (current.ms === null) return
      const now = Date.now()
      const elapsed = Math.max(0, now - current.since)
      current.ms = Math.max(0, current.ms + direction * elapsed)
      current.since = now
      display(direction < 0 ? Math.ceil(current.ms / 1000) : Math.floor(current.ms / 1000))
    }
    const interval = setInterval(refresh, 250)
    document.addEventListener('visibilitychange', refresh)
    window.addEventListener('pageshow', refresh)
    return () => {
      clearInterval(interval)
      document.removeEventListener('visibilitychange', refresh)
      window.removeEventListener('pageshow', refresh)
      refresh()
    }
  }, [running, direction])
  return [seconds, reset]
}
