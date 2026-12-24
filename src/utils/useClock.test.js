import { act, renderHook } from '@testing-library/react'
import { useClock } from './useClock'

beforeEach(() => { jest.useFakeTimers(); jest.setSystemTime(0) })
afterEach(() => jest.useRealTimers())

test('countdown catches up after sleep, pauses and clamps to zero', () => {
  const { result, rerender } = renderHook(active => useClock(90, active), { initialProps: true })
  act(() => {
    jest.setSystemTime(42000)
    document.dispatchEvent(new Event('visibilitychange'))
  })
  expect(result.current[0]).toBe(48)
  rerender(false)
  act(() => jest.advanceTimersByTime(60000))
  expect(result.current[0]).toBe(48)
  rerender(true)
  act(() => jest.advanceTimersByTime(50000))
  expect(result.current[0]).toBe(0)
})

test('stopwatch includes time without ticks and preserves partial seconds on pause', () => {
  const { result, rerender } = renderHook(active => useClock(0, active, 1), { initialProps: true })
  act(() => {
    jest.setSystemTime(15750)
    window.dispatchEvent(new Event('pageshow'))
  })
  expect(result.current[0]).toBe(15)
  rerender(false)
  act(() => jest.advanceTimersByTime(5000))
  rerender(true)
  act(() => jest.advanceTimersByTime(250))
  expect(result.current[0]).toBe(16)
  act(() => result.current[1](0))
  expect(result.current[0]).toBe(0)
})
