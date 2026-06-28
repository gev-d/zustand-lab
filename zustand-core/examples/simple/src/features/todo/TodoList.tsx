import { useTodoStore } from './store'

export function TodoList() {
  const todos = useTodoStore((state) => state.todos)
  const toggleTodo = useTodoStore((state) => state.toggleTodo)
  const removeTodo = useTodoStore((state) => state.removeTodo)

  if (todos.length === 0) {
    return <p style={{ opacity: 0.4 }}>No todos yet.</p>
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {todos.map((todo) => (
        <li key={todo.id} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.25rem' }}>
          <span
            onClick={() => toggleTodo(todo.id)}
            style={{
              cursor: 'pointer',
              textDecoration: todo.done ? 'line-through' : 'none',
              opacity: todo.done ? 0.5 : 1,
              flex: 1,
            }}
          >
            {todo.text}
          </span>
          <button onClick={() => removeTodo(todo.id)}>✕</button>
        </li>
      ))}
    </ul>
  )
}
