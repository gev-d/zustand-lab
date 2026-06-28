import { create } from "zustand";
import { produce } from "immer";

export interface Todo {
  id: number;
  text: string;
  done: boolean;
}

interface ITodoState {
  todos: Todo[];
  selectedId: number | null;
}

interface ITodoActions {
  addTodo: (text: string) => void;
  toggleTodo: (id: number) => void;
  removeTodo: (id: number) => void;
  selectTodo: (id: number | null) => void;
}

type TTodoStore = ITodoState & ITodoActions;

let nextId = 1;

export const useTodoStore = create<TTodoStore>((set) => ({
  todos: [],
  selectedId: null,
  selectTodo: (id) =>
    set(
      produce((state: TTodoStore) => {
        state.selectedId = id;
      }),
    ),
  addTodo: (text) =>
    set(
      produce((state: TTodoStore) => {
        state.todos.push({ id: nextId++, text, done: false });
      }),
    ),
  toggleTodo: (id) =>
    set(
      produce((state: TTodoStore) => {
        const todo = state.todos.find((t) => t.id === id);
        if (todo) todo.done = !todo.done;
      }),
    ),
  removeTodo: (id) =>
    set(
      produce((state: TTodoStore) => {
        state.todos = state.todos.filter((t) => t.id !== id);
      }),
    ),
}));
