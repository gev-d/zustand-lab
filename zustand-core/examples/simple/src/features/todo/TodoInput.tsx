import { useState } from 'react'
import { useTodoStore } from './store'

export function TodoInput() {
  const addTodo = useTodoStore((state) => state.addTodo)
  const [input, setInput] = useState('')

  const handleAdd = () => {
    const text = input.trim()
    if (!text) return
    addTodo(text)
    setInput('')
  }

  return (
    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        placeholder="Add a todo…"
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  )
}
