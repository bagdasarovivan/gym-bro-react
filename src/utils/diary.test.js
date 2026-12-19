import { matchesExercise, previousSession, completedTargets, canSave, summarize, periodStart, validEdit, editSets } from './diary'
import { fetchAllRows } from './db'

test('search ignores case, extra spaces and ё across languages', () => {
  expect(matchesExercise('Жим лёжа','Bench press','  ЖИМ   лежа ')).toBe(true)
  expect(matchesExercise('Жим лёжа','Bench press','bench')).toBe(true)
  expect(matchesExercise('Жим лёжа','Bench press','тяга')).toBe(false)
})

test('previous session respects variant and diary date', () => {
  const row = (name, date) => ({ exercises:{name}, workout_date:date, sets:[{ weight:10, reps:2 }] })
  const rows = [row('Жим лёжа','2026-02-01'), row('Жим лёжа (Узкий)','2026-02-03'), row('Жим лёжа','2026-02-05')]
  expect(previousSession(rows,'Жим лёжа','2026-02-04')).toBe(rows[0])
  expect(previousSession(rows,'Жим лёжа (Узкий)','2026-02-04')).toBe(rows[1])
  expect(previousSession(rows,'Жим лёжа (Широкий)','2026-02-04')).toBeNull()
})

test('target requires both planned reps and load, including timed targets', () => {
  const ex = { target:{weight:95,reps:5}, sets:[{weight:95,reps:4},{weight:90,reps:5},{weight:95,reps:5}] }
  expect(completedTargets(ex,'heavy')).toBe(1)
  expect(completedTargets({target:{reps:45},sets:[{weight:40},{weight:45}]},'timed')).toBe(1)
})
test('empty cards cannot save a workout', () => {
  expect(canSave([{name:'Жим лёжа',sets:[{weight:100,reps:0}]}])).toBe(false)
  expect(canSave([{name:'Жим лёжа',sets:[{weight:100,reps:3}]}])).toBe(true)
})
test('counts dates only once and isolates monthly volume', () => {
  const row = workout_date => ({workout_date, sets:[{weight:95,reps:5}]})
  expect(summarize([row('2026-01-31'),row('2026-02-01'),row('2026-02-01')],'2026-02'))
    .toEqual({monthW:1,totalW:2,monthKg:950,byDay:{1:950}})
  expect(periodStart(new Date(2026,2,1),7)).toEqual(new Date(2026,1,23))
})
test('invalid edits cannot zero an exercise', () => {
  expect(validEdit({weight:'',reps:'5'},'heavy')).toBe(false)
  expect(validEdit({weight:'0',reps:'5'},'bodyweight')).toBe(true)
  expect(validEdit({weight:'0',time_sec:'30'},'timed')).toBe(true)
  expect(validEdit({cardio:true,time_sec:120,distance_km:'1,5'})).toBe(true)
  expect(validEdit({cardio:true,time_sec:0})).toBe(false)
})

function database(failure) {
  const calls = []
  const db = {from: () => {
    let operation = 'read'
    const query = {
      select: () => query, eq: () => query, single: () => query, in: () => query,
      update: () => { operation = 'update'; return query },
      insert: () => { operation = 'insert'; return query },
      delete: () => { operation = 'delete'; return query },
      then(resolve) {
        calls.push(operation)
        resolve(operation === failure ? {error:Error('offline')} : {data:operation === 'read' ? [{set_no:1},{set_no:2}] : [{set_no:2}]})
      }
    }
    return query
  }}
  return {db,calls}
}
const sets = [1,2,3].map(set_no => ({workout_id:1,set_no,weight:90,reps:5}))
test('failed additions leave all original rows intact', async () => {
  const {db,calls} = database('insert')
  await expect(editSets(db,1,sets)).rejects.toThrow('offline')
  expect(calls).toEqual(['read','insert'])
})
test('failed update never triggers deletion', async () => {
  const {db,calls} = database('update')
  await expect(editSets(db,1,sets.slice(0,1))).rejects.toThrow('offline')
  expect(calls).toEqual(['read','update'])
})
test('only trim after a successful update', async () => {
  const {db,calls} = database()
  await editSets(db,1,sets.slice(0,1))
  expect(calls).toEqual(['read','update','delete'])
})
test('failure on the second page cannot replace history with partial rows', async () => {
  const range = jest.fn().mockResolvedValueOnce({data:Array(1000).fill({})}).mockResolvedValueOnce({error:Error('offline')})
  await expect(fetchAllRows(() => ({range}),{strict:true})).rejects.toThrow('offline')
  expect(range).toHaveBeenLastCalledWith(1000,1999)
})
