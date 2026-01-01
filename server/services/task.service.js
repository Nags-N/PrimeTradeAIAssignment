const Task = require('../models/Task');
const ErrorResponse = require('../utils/ErrorResponse');

// Create new task
const createTask = async (taskData, userId) => {
    const task = await Task.create({
        ...taskData,
        user: userId,
    });
    return task;
};

// Get user tasks
const getTasks = async (userId) => {
    const tasks = await Task.find({ user: userId }).sort({ createdAt: -1 });
    return tasks;
};

// Update task
const updateTask = async (taskId, updateData, userId) => {
    let task = await Task.findById(taskId);

    if (!task) {
        throw new ErrorResponse('Task not found', 404);
    }

    // Check ownership
    if (task.user.toString() !== userId.toString()) {
        throw new ErrorResponse('Not authorized to update this task', 401);
    }

    task = await Task.findByIdAndUpdate(taskId, updateData, {
        new: true,
        runValidators: true,
    });

    return task;
};

// Delete task
const deleteTask = async (taskId, userId) => {
    const task = await Task.findById(taskId);

    if (!task) {
        throw new ErrorResponse('Task not found', 404);
    }

    // Check ownership
    if (task.user.toString() !== userId.toString()) {
        throw new ErrorResponse('Not authorized to delete this task', 401);
    }

    await task.deleteOne();
    return { id: taskId };
};

module.exports = {
    createTask,
    getTasks,
    updateTask,
    deleteTask,
};
