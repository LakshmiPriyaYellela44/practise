// tasks.js
let tasks = [];

const getAllTasks = () => {
  return tasks;
}

const addTask = (task) => {
  tasks.push(task);
}

const updateTask = (index, newTask) => {
  tasks[index] = newTask;
}

const deleteTask = (index) => {
  tasks.splice(index, 1);
}

module.exports = {
  getAllTasks,
  addTask,
  updateTask,
  deleteTask
};