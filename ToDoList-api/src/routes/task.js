const { getTasks, postTask, deleteTask, updateTask } = require('../controllers/task');

const taskRouter = require('express').Router();

taskRouter.get('/', getTasks);
taskRouter.post('/', postTask);
taskRouter.put('/:id', updateTask);
taskRouter.delete('/:id', deleteTask);

module.exports = taskRouter