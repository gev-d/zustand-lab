import { useCounterStore } from './store'

export function Counter() {
  const { count, increment, decrement, reset } = useCounterStore()

  return (
    <section>
      <h2>Counter</h2>
      <p style={{ fontSize: '2rem', margin: '0.5rem 0' }}>{count}</p>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button onClick={decrement}>−</button>
        <button onClick={increment}>+</button>
        <button onClick={reset}>Reset</button>
      </div>
    </section>
  )
}
