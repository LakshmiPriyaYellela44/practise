// ToDoList Component
import React, { useState } from 'react';

const ToDoList = () => {
  const [tasks, setTasks] = useState([]);

  // Function to add a new task
  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  return (
    <div>
      <h2>To-Do List</h2>
      {/* Display list of tasks here */}
    </div>
  );
};

export default ToDoList;