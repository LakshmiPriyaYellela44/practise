// TaskForm.js
import React, { useState } from 'react';

const TaskForm = ({ addTask }) => {
    const [taskTitle, setTaskTitle] = useState('');

    const handleSubmit = (e) => {
      e.preventDefault();
      if (!taskTitle.trim()) {
        return;
      }
      addTask({ title: taskTitle });
      setTaskTitle('');
    };

    return (
      <form onSubmit={handleSubmit}>
        <input type="text" value={taskTitle} onChange={(e) => setTaskTitle(e.target.value)} placeholder="Add a new task" />
        <button type="submit">Add Task</button>
      </form>
    );
};

export default TaskForm;
