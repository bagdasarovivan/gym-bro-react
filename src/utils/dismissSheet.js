// Only animate explicit dismissal. Saving or opening another sheet stays immediate.
export function dismissSheet(event, close) {
  const overlay = event.currentTarget.closest('.modal-overlay, .timer-modal-overlay')
  if (!overlay?.animate || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    close()
    return
  }
  if (overlay.inert) return
  overlay.inert = true
  const options = { duration: 150, easing: 'ease-out', fill: 'forwards' }
  overlay.firstElementChild?.animate([{ transform: 'translateY(12%)' }], options)
  const finish = () => { if (overlay.isConnected) close() }
  overlay.animate([{ opacity: 0 }], options).finished.then(finish, finish)
}
