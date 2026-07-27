import { Router } from 'express';

import Paths from '@src/common/constants/Paths';

import TodoRoutes from './TodoRoutes';

/******************************************************************************
                                Setup
******************************************************************************/

const apiRouter = Router();

// ----------------------- Add TodoRouter --------------------------------- //

const todoRouter = Router();

todoRouter.get(Paths.Todos.Get, TodoRoutes.getAll);
todoRouter.get(Paths.Todos.GetOne, TodoRoutes.getOne);
todoRouter.post(Paths.Todos.Add, TodoRoutes.add);
todoRouter.put(Paths.Todos.Update, TodoRoutes.update);
todoRouter.delete(Paths.Todos.Delete, TodoRoutes.delete);

apiRouter.use(Paths.Todos._, todoRouter);

/******************************************************************************
                                Export
******************************************************************************/

export default apiRouter;
