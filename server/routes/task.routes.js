const express = require('express');
const router = express.Router();
const {
    getTasks,
    createTask,
    updateTask,
    deleteTask,
} = require('../controllers/task.controller');
const { protect } = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const { createTaskSchema, updateTaskSchema } = require('../validators/task.validator');

// All routes are protected
router.use(protect);

router.route('/')
    .get(getTasks)
    .post(validate(createTaskSchema), createTask);

router.route('/:id')
    .put(validate(updateTaskSchema), updateTask)
    .delete(deleteTask);

module.exports = router;
