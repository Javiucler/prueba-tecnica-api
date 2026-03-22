import { jest, describe, it, expect, beforeEach } from '@jest/globals';

jest.unstable_mockModule('../models/Task.js', () => ({
  Task: {
    create: jest.fn(),
    findOneAndUpdate: jest.fn(),
    findOneAndDelete: jest.fn(),
  },
}));

const { createTask, updateTask, deleteTask } = await import('./taskController.js');
const { Task } = await import('../models/Task.js');

describe('Task Controller', () => {
  let req, res, next;

  beforeEach(() => {
    req = {
      params: {},
      body: {},
      user: { id: 'user123' },
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };
    next = jest.fn();
    jest.clearAllMocks();
  });

  describe('createTask', () => {
    it('should create a task successfully and return 201', async () => {
      const mockTask = { title: 'Test Task', userId: 'user123', _id: 'taskabc' };
      req.body = { title: 'Test Task', description: 'Desc', status: 'pending' };
      Task.create.mockResolvedValue(mockTask);

      await createTask(req, res, next);

      expect(Task.create).toHaveBeenCalledWith(
        expect.objectContaining({
          title: 'Test Task',
          userId: 'user123',
        }),
      );
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith({
        status: 'success',
        data: { task: mockTask },
      });
    });

    it('should return 400 if database creation fails', async () => {
      Task.create.mockRejectedValue(new Error('Validation Failed'));

      await createTask(req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        status: 'error',
        message: 'Validation Failed',
      });
    });

    it('should include the responsible field if provided in body', async () => {
      req.body = { title: 'Task', responsible: 'Jane Doe' };
      Task.create.mockResolvedValue(req.body);

      await createTask(req, res, next);

      expect(Task.create).toHaveBeenCalledWith(
        expect.objectContaining({
          responsible: 'Jane Doe',
        }),
      );
    });
  });

  describe('updateTask', () => {
    it('should update and return the task with 200', async () => {
      const updatedTask = { _id: 'task1', title: 'Updated' };
      req.params.id = 'task1';
      req.body = { title: 'Updated' };
      Task.findOneAndUpdate.mockResolvedValue(updatedTask);

      await updateTask(req, res, next);

      expect(Task.findOneAndUpdate).toHaveBeenCalledWith({ _id: 'task1', userId: 'user123' }, req.body, { new: true, runValidators: true });
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        status: 'success',
        data: { task: updatedTask },
      });
    });

    it('should return 404 if task is not found or belongs to another user', async () => {
      Task.findOneAndUpdate.mockResolvedValue(null);
      req.params.id = 'nonexistent';

      await updateTask(req, res, next);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Task not found or unauthorized',
      });
    });

    it('should return 400 if update data is invalid', async () => {
      Task.findOneAndUpdate.mockRejectedValue(new Error('Invalid status'));

      await updateTask(req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        status: 'error',
        message: 'Invalid status',
      });
    });
  });

  describe('deleteTask', () => {
    it('should delete the task and return 204', async () => {
      req.params.id = 'task1';
      Task.findOneAndDelete.mockResolvedValue({ _id: 'task1' });

      await deleteTask(req, res, next);

      expect(res.status).toHaveBeenCalledWith(204);
      expect(res.json).toHaveBeenCalledWith({
        status: 'success',
        data: null,
      });
    });

    it('should return 404 if trying to delete a non-existent task', async () => {
      Task.findOneAndDelete.mockResolvedValue(null);

      await deleteTask(req, res, next);

      expect(res.status).toHaveBeenCalledWith(404);
    });

    it('should return 400 if database fails during deletion', async () => {
      Task.findOneAndDelete.mockRejectedValue(new Error('Delete Error'));

      await deleteTask(req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        status: 'error',
        message: 'Delete Error',
      });
    });
  });
});
