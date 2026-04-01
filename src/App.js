import React, { useState } from 'react';
import TodoList from './components/TodoList';
import AddTaskForm from './components/AddTaskForm';

const App = () => {
    const [tasks, setTasks] = useState([]);

    // Function to add new task
    const addTask = (task) => {
        setTasks([...tasks, task]);
    };

    return (
        <div className='app-container'>
            <h1>To-Do Application</h1>
            <AddTaskForm addTask={addTask} />
            <TodoList tasks={tasks} />
        </div>
    );
};

export default App;