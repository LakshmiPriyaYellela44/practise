// ToDoApp.js
import React, { useState } from 'react';

const ToDoApp = () => {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState('');

    const addTask = () => {
        if (newTask.trim() !== '') {
            setTasks([...tasks, newTask]);
            setNewTask('');
        }
    };

    const deleteTask = (index) => {
        const updatedTasks = tasks.filter((task, i) => i !== index);
        setTasks(updatedTasks);
    };

    return (
        <div>
            <h1>To-Do App</h1>
            <input type='text' value={newTask} onChange={(e) => setNewTask(e.target.value)} />
            <button onClick={addTask}>Add Task</button>
            {tasks.map((task, index) => (
                <div key={index}>{task} <button onClick={() => deleteTask(index)}>Delete</button></div>
            ))}
        </div>
    );
};

export default ToDoApp;