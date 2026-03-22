import { Task } from '../models/Task.js';

export const createTask = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;

    const newTask = await Task.create({
      title,
      description,
      status,
      userId: req.user.id,
      responsible: req.body.responsible,
    });

    res.status(201).json({
      status: 'success',
      data: { task: newTask },
    });
  } catch (err) {
    res.status(400).json({ status: 'error', message: err.message });
  }
};

export const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndUpdate({ _id: req.params.id, userId: req.user.id }, req.body, { new: true, runValidators: true });

    if (!task) {
      return res.status(404).json({ message: 'Task not found or unauthorized' });
    }

    res.status(200).json({ status: 'success', data: { task } });
  } catch (err) {
    res.status(400).json({ status: 'error', message: err.message });
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
    });
    if (!task) {
      return res.status(404).json({ message: 'Task not found or unauthorized' });
    }

    res.status(204).json({ status: 'success', data: null });
  } catch (err) {
    res.status(400).json({ status: 'error', message: err.message });
  }
};
