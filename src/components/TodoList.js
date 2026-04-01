// ToDoList Component
import React from 'react';

const ToDoList = ({ tasks, onDeleteTask }) => {
  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>{task.title} <button onClick={() => onDeleteTask(task.id)}>Delete</button></li>
      ))}
    </ul>
  );
};

export default ToDoList;
