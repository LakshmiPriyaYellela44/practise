// tasks.js
let tasks = [];

const getTasks = () => {
    return tasks;
};

const addTask = (task) => {
    tasks.push(task);
};

const updateTask = (index, updatedTask) => {
    tasks[index] = updatedTask;
};

const deleteTask = (index) => {
    tasks.splice(index, 1);
};

module.exports = {
    getTasks,
    addTask,
    updateTask,
    deleteTask
};