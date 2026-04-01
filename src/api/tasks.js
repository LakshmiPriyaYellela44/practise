// API functions for managing tasks

let tasks = [];

export const getAllTasks = () => {
  return tasks;
};

export const addTask = (task) => {
  tasks.push(task);
};

export const updateTask = (id, updatedTask) => {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, ...updatedTask } : task
  );
};

export const deleteTask = (id) => {
  tasks = tasks.filter(task => task.id !== id);
};