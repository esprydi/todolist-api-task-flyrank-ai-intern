import { ITodo } from '../models/Todo';

// In-memory data store
let todos: ITodo[] = [];
let nextId = 1;

/**
 * Get all todos.
 */
function getAll(): Promise<ITodo[]> {
  return Promise.resolve(todos);
}

/**
 * Get one todo by id.
 */
function getOne(id: number): Promise<ITodo | null> {
  const todo = todos.find(t => t.id === id);
  return Promise.resolve(todo || null);
}

/**
 * Add one todo.
 */
function add(todo: ITodo): Promise<ITodo> {
  todo.id = nextId++;
  todo.createdAt = new Date();
  todos.push(todo);
  return Promise.resolve(todo);
}

/**
 * Update a todo.
 */
function update(todo: ITodo): Promise<ITodo | null> {
  const index = todos.findIndex(t => t.id === todo.id);
  if (index >= 0) {
    todos[index] = { ...todos[index], ...todo };
    return Promise.resolve(todos[index]);
  }
  return Promise.resolve(null);
}

/**
 * Delete one todo.
 */
function delete_(id: number): Promise<boolean> {
  const initialLength = todos.length;
  todos = todos.filter(t => t.id !== id);
  return Promise.resolve(todos.length < initialLength);
}

export default {
  getAll,
  getOne,
  add,
  update,
  delete: delete_,
} as const;
