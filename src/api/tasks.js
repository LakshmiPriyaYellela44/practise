// tasks.js
let tasks = [
  { id: 1, title: 'Task 1', completed: false },
  { id: 2, title: 'Task 2', completed: true },
  { id: 3, title: 'Task 3', completed: false }
];

export const getTasks = () => {
  return tasks;
};

export const addTask = (title) => {
  const newTask = {
    id: tasks.length + 1,
    title: title,
    completed: false
  };
  tasks.push(newTask);
};

export const updateTask = (id) => {
  const task = tasks.find(task => task.id === id);
  if (task) {
    task.completed = !task.completed;
  }
};

export const deleteTask = (id) => {
  tasks = tasks.filter(task => task.id !== id);
};