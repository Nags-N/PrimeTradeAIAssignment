const taskService = require('../services/task.service');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');

// @desc    Get all tasks
// @route   GET /api/v1/tasks
// @access  Private
const getTasks = asyncHandler(async (req, res, next) => {
    const tasks = await taskService.getTasks(req.user._id);
    res.json({
        success: true,
        count: tasks.length,
        data: tasks,
    });
});

// @desc    Create new task
// @route   POST /api/v1/tasks
// @access  Private
const createTask = asyncHandler(async (req, res, next) => {
    const task = await taskService.createTask(req.body, req.user._id);
    res.status(201).json({
        success: true,
        data: task,
    });
});

// @desc    Update task
// @route   PUT /api/v1/tasks/:id
// @access  Private
const updateTask = asyncHandler(async (req, res, next) => {
    const task = await taskService.updateTask(req.params.id, req.body, req.user._id);
    res.json({
        success: true,
        data: task,
    });
});

// @desc    Delete task
// @route   DELETE /api/v1/tasks/:id
// @access  Private
const deleteTask = asyncHandler(async (req, res, next) => {
    await taskService.deleteTask(req.params.id, req.user._id);
    res.json({
        success: true,
        data: {},
    });
});

module.exports = {
    getTasks,
    createTask,
    updateTask,
    deleteTask,
};
