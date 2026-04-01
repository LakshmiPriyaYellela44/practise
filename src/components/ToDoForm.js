// This component handles the form for adding new tasks
import React, { useState } from 'react';

const ToDoForm = ({ addTask }) => {
  const [newTask, setNewTask] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    addTask(newTask);
    setNewTask('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" value={newTask} onChange={(e) => setNewTask(e.target.value)} />
      <button type="submit">Add Task</button>
    </form>
  );
};

export default ToDoForm;