import { EXERCISE_TYPE, normalizeName } from '../data/exerciseCatalog'
import { setFilled, isRepsType } from './records'

const fold = s => s.trim().toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ')
export const matchesExercise = (name, display, query) =>
  [name, display].some(label => fold(label).includes(fold(query)))

export function previousSession(rows, name, date) {
  let last = null
  for (const row of rows || []) {
    if (row.workout_date > date || !row.sets?.length || normalizeName(row.exercises?.name) !== name) continue
    if (!last || row.workout_date >= last.workout_date) last = row
  }
  return last
}

export function completedTargets(ex, type) {
  const { reps = 0, weight = 0 } = ex.target || {}
  return ex.sets.filter(s => {
    if (!setFilled(s, type)) return false
    if (type === 'timed') return s.weight >= reps
    if (type === 'cardio') return true
    return s.reps >= reps && (type === 'bodyweight' || s.weight >= weight)
  }).length
}

export function canSave(exercises) {
  return exercises.some(ex => ex.sets.some(s => setFilled(s, EXERCISE_TYPE[ex.name])))
}

export function summarize(rows, month) {
  const dates = new Set(), byDay = {}
  let monthKg = 0
  for (const { workout_date: date, sets } of rows) {
    dates.add(date)
    if (!date.startsWith(month)) continue
    const day = Number(date.slice(8))
    const kg = (sets || []).reduce((sum, s) => sum + (s.weight > 0 && s.reps > 0 ? s.weight * s.reps : 0), 0)
    byDay[day] = (byDay[day] || 0) + kg
    monthKg += kg
  }
  return { totalW: dates.size, monthW: Object.keys(byDay).length, monthKg, byDay }
}

export function periodStart(today, days) {
  const start = new Date(today)
  start.setDate(start.getDate() - days + 1)
  return start
}

export function validEdit(s, type) {
  const number = v => Number(String(v ?? '').replace(',', '.'))
  const weight = number(s.weight), reps = number(s.reps)
  if (!Number.isFinite(weight) || weight < 0) return false
  if (type === 'timed' || s.cardio) {
    return Number.isInteger(number(s.time_sec)) && number(s.time_sec) > 0 &&
      Number.isFinite(number(s.distance_km)) && number(s.distance_km) >= 0 &&
      Number.isInteger(number(s.calories)) && number(s.calories) >= 0
  }
  return Number.isInteger(reps) && reps > 0 && (isRepsType(type) || weight > 0)
}

// Preserve existing rows across request failures. Re-read positions on retry.
// This is deliberately not a delete-all followed by an insert.
export async function editSets(db, id, rows) {
  if (!rows.length) throw new Error('Empty edit')
  const { data, error } = await db.from('sets').select('set_no').eq('workout_id', id)
  if (error || !data) throw error || new Error('Missing sets')
  const positions = new Set(data.map(s => s.set_no))
  if (positions.size !== data.length || [...positions].some(n => !Number.isInteger(n))) throw new Error('Invalid positions')
  const added = rows.filter(r => !positions.has(r.set_no))
  if (added.length) {
    const result = await db.from('sets').insert(added)
    if (result.error) throw result.error
  }
  for (const { set_no, workout_id, ...values } of rows) {
    if (!positions.has(set_no)) continue
    const result = await db.from('sets').update(values).eq('workout_id', id).eq('set_no', set_no).select('set_no').single()
    if (result.error || !result.data) throw result.error || new Error('Update failed')
  }
  const removed = [...positions].filter(n => !rows.some(r => r.set_no === n))
  if (removed.length) {
    const result = await db.from('sets').delete().eq('workout_id', id).in('set_no', removed).select('set_no')
    if (result.error || result.data?.length !== removed.length) throw result.error || new Error('Delete failed')
  }
}
