import React, { useState } from 'react';

const TodoList = () => {
    const [tasks, setTasks] = useState([]);

    // Function to handle task deletion
    const deleteTask = (taskId) => {
        setTasks(tasks.filter(task => task.id !== taskId));
    };

    return (
        <div className='todo-list'>
            {tasks.map(task => (
                <div key={task.id} className='task'>
                    <span>{task.title}</span>
                    <button onClick={() => deleteTask(task.id)}>&times;</button>
                </div>
            ))}
        </div>
    );
};

export default TodoList;