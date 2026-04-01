// ToDoList.js
import React, { useState } from 'react';

const ToDoList = () => {
  const [tasks, setTasks] = useState([]);

  return (
    <div>
      <h1>To-Do List</h1>
      {/* Add task form */}
      <form>
        <input type='text' placeholder='Enter task...' />
        <button type='submit'>Add Task</button>
      </form>
      {/* Task list */}
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
    </div>
  );
}

export default ToDoList;