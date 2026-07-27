import HttpStatusCodes from '@src/common/constants/HttpStatusCodes';
import TodoService from '../services/TodoService';
import { ITodo } from '../models/Todo';
import { Request, Response } from 'express';

/**
 * @swagger
 * components:
 *   schemas:
 *     Todo:
 *       type: object
 *       required:
 *         - title
 *       properties:
 *         id:
 *           type: integer
 *           description: The auto-generated id of the todo
 *         title:
 *           type: string
 *           description: The title of your todo
 *         description:
 *           type: string
 *           description: Description of the todo
 *         completed:
 *           type: boolean
 *           description: Status of the todo
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Creation date
 */

/**
 * @swagger
 * tags:
 *   name: Todos
 *   description: The todos managing API
 */

/**
 * @swagger
 * /api/todos/all:
 *   get:
 *     summary: Returns the list of all the todos
 *     tags: [Todos]
 *     responses:
 *       200:
 *         description: The list of the todos
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 todos:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Todo'
 */
async function getAll(_: Request, res: Response) {
  const todos = await TodoService.getAll();
  res.status(HttpStatusCodes.OK).json({ todos });
}

/**
 * @swagger
 * /api/todos/{id}:
 *   get:
 *     summary: Get the todo by id
 *     tags: [Todos]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The todo id
 *     responses:
 *       200:
 *         description: The todo description by id
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 todo:
 *                   $ref: '#/components/schemas/Todo'
 *       404:
 *         description: The todo was not found
 */
async function getOne(req: Request, res: Response) {
  const id = +req.params.id;
  const todo = await TodoService.getOne(id);
  res.status(HttpStatusCodes.OK).json({ todo });
}

/**
 * @swagger
 * /api/todos/add:
 *   post:
 *     summary: Create a new todo
 *     tags: [Todos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - todo
 *             properties:
 *               todo:
 *                 type: object
 *                 properties:
 *                   title:
 *                     type: string
 *                   description:
 *                     type: string
 *                   completed:
 *                     type: boolean
 *     responses:
 *       201:
 *         description: The todo was successfully created
 */
async function add(req: Request, res: Response) {
  const { todo } = req.body as { todo: ITodo };
  if (!todo || !todo.title) {
    res.status(HttpStatusCodes.BAD_REQUEST).json({ error: 'Title is required' });
    return;
  }
  await TodoService.addOne(todo);
  res.status(HttpStatusCodes.CREATED).end();
}

/**
 * @swagger
 * /api/todos/update:
 *   put:
 *     summary: Update the todo
 *     tags: [Todos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - todo
 *             properties:
 *               todo:
 *                 $ref: '#/components/schemas/Todo'
 *     responses:
 *       200:
 *         description: The todo was updated
 *       404:
 *         description: The todo was not found
 */
async function update(req: Request, res: Response) {
  const { todo } = req.body as { todo: ITodo };
  if (!todo || !todo.id) {
    res.status(HttpStatusCodes.BAD_REQUEST).json({ error: 'Todo ID is required' });
    return;
  }
  await TodoService.updateOne(todo);
  res.status(HttpStatusCodes.OK).end();
}

/**
 * @swagger
 * /api/todos/delete/{id}:
 *   delete:
 *     summary: Remove the todo by id
 *     tags: [Todos]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The todo id
 *     responses:
 *       200:
 *         description: The todo was deleted
 *       404:
 *         description: The todo was not found
 */
async function delete_(req: Request, res: Response) {
  const id = +req.params.id;
  await TodoService.delete(id);
  res.status(HttpStatusCodes.OK).end();
}

export default {
  getAll,
  getOne,
  add,
  update,
  delete: delete_,
} as const;
