import { CURL, exerciseSaveName, getVariantOptions, isAlternating, normalizeName } from './exerciseCatalog'
import { getAnatomy } from './muscleLoad'
import { baseExName } from '../utils/records'

test('order is independent of grip', () => {
  expect(getVariantOptions(CURL)).toEqual(['Обычный','Молоток'])
  const variants = []
  for (const grip of getVariantOptions(CURL)) {
    const name = exerciseSaveName({name:CURL,grip})
    const alt = exerciseSaveName({name:CURL,grip,alternating:true})
    expect(alt).toBe(CURL + ' (' + grip + ', поочерёдно)')
    expect(getAnatomy(alt)).toEqual(getAnatomy(name))
    expect(baseExName(normalizeName(alt))).toBe(CURL)
    variants.push(name,alt)
  }
  expect(new Set(variants).size).toBe(4)
  expect(variants[0]).toBe(CURL)
  expect(variants[2]).toBe(CURL + ' (Молоток)')
})

test('old alternating drafts stay unspecified and separate hammer curls support alternating', () => {
  const old = {name:CURL,grip:'Поочерёдно'}
  expect(isAlternating(old)).toBe(true)
  expect(exerciseSaveName(old)).toBe(CURL + ' (Поочерёдно)')
  expect(exerciseSaveName({name:'Молотки',alternating:true})).toBe('Молотки (Поочерёдно)')
  expect(exerciseSaveName({name:'Жим лёжа',grip:'Узкий'})).toBe('Жим лёжа (Узкий)')
})
