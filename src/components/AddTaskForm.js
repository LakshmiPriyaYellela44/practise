import React, { useState } from 'react';

const AddTaskForm = ({ addTask }) => {
    const [title, setTitle] = useState('');

    // Function to handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title) return;
        addTask({ id: Date.now(), title });
        setTitle('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type='text' value={title} onChange={(e) => setTitle(e.target.value)} placeholder='Add a new task...' />
            <button type='submit'>Add Task</button>
        </form>
    );
};

export default AddTaskForm;