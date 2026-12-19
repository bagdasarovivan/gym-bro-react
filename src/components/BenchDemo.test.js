import { render, fireEvent, screen } from '@testing-library/react'
import { BenchDemo } from './BenchDemo'

test('reduced motion disables autoplay and an unavailable video restores the original preview', () => {
  const original = window.matchMedia
  window.matchMedia = () => ({ matches: true })
  const play = jest.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()
  try {
    render(<BenchDemo fallback={<span>Static preview</span>}/>)
    const clip = screen.getByLabelText('Сбоку')
    fireEvent.loadedMetadata(clip)
    expect(play).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', {name:'Воспроизвести'}))
    expect(play).toHaveBeenCalledTimes(1)
    fireEvent.error(clip)
    expect(screen.getByText('Static preview')).toBeInTheDocument()
  } finally {
    window.matchMedia = original
    play.mockRestore()
  }
})
