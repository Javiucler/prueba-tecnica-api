import mongoose from 'mongoose';

const TaskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'A task must have a title'],
      trim: true,
    },
    description: {
      type: String,
      required: false,
      default: '',
    },
    responsible: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    status: {
      type: String,
      enum: {
        values: ['todo', 'in-progress', 'completed'], // Replaced 'new' with 'todo'
        message: '{VALUE} is not a valid status',
      },
      default: 'todo',
      lowercase: true,
      trim: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'A task must belong to a user'],
    },
  },
  {
    timestamps: true,
  },
);

TaskSchema.index({ userId: 1 });
TaskSchema.index({ responsible: 1 });

export const Task = mongoose.model('Task', TaskSchema);
