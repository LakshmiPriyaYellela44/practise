// tasks.js
let tasks = [];

const getAllTasks = () => {
  return tasks;
};

const createTask = (task) => {
  tasks.push(task);
};

const updateTask = (id, updatedTask) => {
  tasks = tasks.map(task => task.id === id ? updatedTask : task);
};

const deleteTask = (id) => {
  tasks = tasks.filter(task => task.id !== id);
};

export { getAllTasks, createTask, updateTask, deleteTask };