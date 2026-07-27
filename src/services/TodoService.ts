import TodoRepo from '../repos/TodoRepo';
import { ITodo } from '../models/Todo';
import { RouteError } from '@src/common/utils/route-errors';
import HttpStatusCodes from '@src/common/constants/HttpStatusCodes';

export const TODO_NOT_FOUND_ERR = 'Todo not found';

/**
 * Get all todos.
 */
function getAll(): Promise<ITodo[]> {
  return TodoRepo.getAll();
}

/**
 * Get one todo by id.
 */
async function getOne(id: number): Promise<ITodo> {
  const todo = await TodoRepo.getOne(id);
  if (!todo) {
    throw new RouteError(HttpStatusCodes.NOT_FOUND, TODO_NOT_FOUND_ERR);
  }
  return todo;
}

/**
 * Add one todo.
 */
function addOne(todo: ITodo): Promise<ITodo> {
  return TodoRepo.add(todo);
}

/**
 * Update one todo.
 */
async function updateOne(todo: ITodo): Promise<ITodo> {
  const updatedTodo = await TodoRepo.update(todo);
  if (!updatedTodo) {
    throw new RouteError(HttpStatusCodes.NOT_FOUND, TODO_NOT_FOUND_ERR);
  }
  return updatedTodo;
}

/**
 * Delete a todo by its id.
 */
async function deleteOne(id: number): Promise<void> {
  const deleted = await TodoRepo.delete(id);
  if (!deleted) {
    throw new RouteError(HttpStatusCodes.NOT_FOUND, TODO_NOT_FOUND_ERR);
  }
}

export default {
  getAll,
  getOne,
  addOne,
  updateOne,
  delete: deleteOne,
} as const;
