import { Router } from 'express';
import { createTask, updateTask, deleteTask } from '../controllers/taskController.js';
import { protect } from '../middleware/auth.js';
import { validate, validateParams } from '../middleware/validate.js';
import { CreateTaskSchema, UpdateTaskSchema } from '../schemas/taskSchema.js';
import { IdParamSchema } from '../schemas/common.js';

export const taskRouter = Router();

taskRouter.use(protect);

/**
 * @openapi
 * /api/tasks:
 *   post:
 *     summary: Create a new task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Add new status value for the Task"
 *               description:
 *                 type: string
 *                 example: "We are only allowing 'todo', 'in-progress' and 'done'. We are missing a 'QA' status for testing."
 *               responsible:
 *                 type: string
 *                 description: MongoDB User ID of the assigned person
 *                 example: "65f0a1b2c3d4e5f6a7b8c9d1"
 *               status:
 *                 type: string
 *                 enum: [todo, in-progress, completed]
 *                 default: todo
 *     responses:
 *       201:
 *         description: Task created successfully
 *       400:
 *         description: Validation error
 */
taskRouter.post('/', validate(CreateTaskSchema), createTask);

/**
 * @openapi
 * /api/tasks/{id}:
 *   patch:
 *     summary: Update task status or details
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The task ID
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Update task title"
 *               description:
 *                 type: string
 *                 example: "Update task description"
 *               status:
 *                 type: string
 *                 enum: [todo, in-progress, completed]
 *                 example: "in-progress"
 *               responsible:
 *                 type: string
 *                 description: MongoDB User ID of the new assigned person
 *     responses:
 *       200:
 *         description: Task updated successfully
 *       400:
 *         description: Validation error (e.g. invalid status)
 *       404:
 *         description: Task not found or unauthorized
 */
taskRouter.patch('/:id', validateParams(IdParamSchema), validate(UpdateTaskSchema), updateTask);

/**
 * @openapi
 * /api/tasks/{id}:
 *   delete:
 *     summary: Delete a task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Task deleted (No content)
 *       404:
 *         description: Task not found or unauthorized
 */
taskRouter.delete('/:id', validateParams(IdParamSchema), deleteTask);
