import { TodoInput } from './TodoInput'
import { TodoList } from './TodoList'

export function Todos() {
  return (
    <section>
      <h2>Todos</h2>
      <TodoInput />
      <TodoList />
    </section>
  )
}
