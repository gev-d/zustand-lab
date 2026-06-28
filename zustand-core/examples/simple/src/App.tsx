import { Counter } from './features/counter'
import { Todos } from './features/todo'

export function App() {
  return (
    <main style={{ fontFamily: 'sans-serif', maxWidth: 480, margin: '2rem auto', padding: '0 1rem' }}>
      <h1>Zustand — simple example</h1>
      <Counter />
      <hr />
      <Todos />
    </main>
  )
}
