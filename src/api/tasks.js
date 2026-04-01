// tasks API
let tasks = [
  { id: 1, title: 'Task 1' },
  { id: 2, title: 'Task 2' },
  { id: 3, title: 'Task 3' }
];

const getTasks = () => {
  return tasks;
};

const addTask = (title) => {
  const newTask = { id: tasks.length + 1, title };
  tasks.push(newTask);
};

const deleteTask = (id) => {
  tasks = tasks.filter(task => task.id !== id);
};

export { getTasks, addTask, deleteTask };
