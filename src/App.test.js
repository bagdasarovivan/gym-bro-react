import { act, fireEvent, render, screen } from '@testing-library/react'
import { supabase } from './supabase'
import App from './App'

jest.mock('./supabase', () => ({ supabase: {
  from: jest.fn(),
  auth: {
    getSession: jest.fn(), onAuthStateChange: jest.fn(), signInWithPassword: jest.fn(),
    signUp: jest.fn(), getUser: jest.fn(), updateUser: jest.fn()
  }
} }))

let notify
const auth = supabase.auth
beforeEach(() => {
  localStorage.clear()
  auth.getSession.mockResolvedValue({ data: { session: null } })
  auth.getUser.mockResolvedValue({ data: { user: null } })
  auth.updateUser.mockResolvedValue({ error: null })
  auth.onAuthStateChange.mockImplementation(cb => {
    notify = cb
    return { data: { subscription: { unsubscribe: jest.fn() } } }
  })
  supabase.from.mockImplementation(table => {
    const query = Promise.resolve(table === 'workouts' ? { error: Error('offline') } : { data: [] })
    for (const key of ['select','eq','order','range','insert','gte','lte']) query[key] = () => query
    return query
  })
})
afterEach(() => jest.restoreAllMocks())

async function open() {
  render(<App />)
  await screen.findByRole('button', { name: 'Войти' })
}
function fill() {
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'example@example.org' } })
  fireEvent.change(screen.getByLabelText('Пароль'), { target: { value: 'dummy-password' } })
}

test('invalid login never registers a new user, including form submit', async () => {
  await open()
  auth.signInWithPassword.mockResolvedValue({ error: { code: 'invalid_credentials' } })
  fill()
  fireEvent.submit(screen.getByLabelText('Пароль').form)
  expect(await screen.findByRole('alert')).toHaveTextContent('Неверный email или пароль')
  expect(auth.signInWithPassword).toHaveBeenCalledTimes(1)
  expect(auth.signUp).not.toHaveBeenCalled()
})

test('a network error permits a login retry', async () => {
  await open()
  auth.signInWithPassword.mockRejectedValueOnce(Error('offline'))
  fill()
  fireEvent.click(screen.getByRole('button', { name: 'Войти' }))
  await screen.findByRole('alert')
  expect(screen.getByRole('button', { name: 'Войти' })).toBeEnabled()
  expect(auth.signUp).not.toHaveBeenCalled()
})

test('registration requires confirmation and sign-out resets the form', async () => {
  await open()
  const confirm = jest.spyOn(window, 'confirm').mockReturnValue(false)
  fireEvent.click(screen.getByRole('button', { name: 'Регистрация' }))
  fill()
  const register = screen.getByRole('button', { name: 'Зарегистрироваться' })
  fireEvent.click(register)
  expect(confirm).toHaveBeenCalledWith(expect.stringContaining('example@example.org'))
  expect(auth.signUp).not.toHaveBeenCalled()
  confirm.mockReturnValue(true)
  auth.signUp.mockResolvedValue({ data: { session: {} } })
  fireEvent.click(register)
  await screen.findByRole('button', { name: 'Зарегистрироваться' })
  expect(auth.signUp).toHaveBeenCalledTimes(1)
  await act(async () => { notify('SIGNED_IN', { user: { id: 'a' } }) })
  expect(await screen.findByText('Не удалось загрузить тренировки.')).toBeInTheDocument()
  await act(async () => { notify('SIGNED_OUT', null) })
  expect(screen.getByText('Войди в свой аккаунт')).toBeInTheDocument()
  expect(screen.getByLabelText('Пароль')).toHaveValue('')
})

test('cached history survives a failed refresh and never removes a different draft', async () => {
  const name = 'Жим лёжа', date = '2026-01-01'
  localStorage.setItem('gymBroRows_a', JSON.stringify([{id:1, workout_date:date, exercises:{name}, sets:[{weight:80,reps:5,set_no:1}]}]))
  localStorage.setItem('gymBroDraft_a', JSON.stringify({date,exercises:[{name,sets:[{weight:90,reps:3}],open:true}]}))
  await open()
  await act(async () => { notify('SIGNED_IN', { user: { id: 'a' } }) })
  expect(await screen.findByText(/Показаны сохранённые данные/)).toBeInTheDocument()
  expect(JSON.parse(localStorage.getItem('gymBroDraft_a')).exercises[0].sets[0].weight).toBe(90)
  await act(async () => { notify('SIGNED_IN', { user: { id: 'b' } }) })
  expect(localStorage.getItem('gymBroDraft_b')).toBeNull()
  expect(screen.queryByText(/Показаны сохранённые данные/)).not.toBeInTheDocument()
})
