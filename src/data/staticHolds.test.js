import { STATIC_NAMES, isStaticHold } from './staticHolds'
import { EXERCISES, EXERCISE_MUSCLES, EXERCISE_TYPE, EXERCISE_INFO, MUSCLE_LABELS, isCardio } from './exerciseCatalog'
import { ANATOMY_LABELS, EXERCISE_ANATOMY } from './muscleLoad'
import { EX_INFO_EN, EX_NAMES_EN } from '../i18n/en/exercises'
import { exMetric, setFilled, uiSetToStored } from '../utils/records'

test('static exercises are distinct from loaded carries', () => {
  expect(new Set(STATIC_NAMES).size).toBe(12)
  expect(isStaticHold('Фермерская прогулка')).toBe(false)
  expect(isStaticHold('Планка')).toBe(true)
  expect(isStaticHold('Боковая планка')).toBe(true)
})
test.each(STATIC_NAMES)('%s supports timed sets with optional load', name => {
  expect(EXERCISES.filter(x => x === name)).toHaveLength(1)
  expect(isCardio(name)).toBe(false)
  const type = EXERCISE_TYPE[name]
  expect(type).toBe('timed')
  expect(exMetric(name)).toBe('time')
  expect(setFilled({weight:0,timedWeight:10},type)).toBe(false)
  expect(setFilled({weight:45},type)).toBe(true)
  expect(uiSetToStored({weight:45,timedWeight:10},type)).toEqual({weight:10,time_sec:45,reps:0})
  expect(EX_NAMES_EN[name]).toBeTruthy()
  for (const info of [EXERCISE_INFO[name],EX_INFO_EN[name]]) {
    for (const key of ['desc','benefit','tips']) expect(info[key]).toBeTruthy()
  }
  for (const key of ['primary','secondary']) {
    for (const group of EXERCISE_MUSCLES[name][key]) expect(MUSCLE_LABELS[group]).toBeTruthy()
    for (const muscle of EXERCISE_ANATOMY[name][key]) expect(ANATOMY_LABELS[muscle]).toBeTruthy()
  }
})
