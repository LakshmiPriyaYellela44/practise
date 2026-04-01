// ToDoList.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ToDoList = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    axios.get('/api/tasks')
      .then(res => {
        setTasks(res.data);
      })
      .catch(err => {
        console.log(err);
      });
  }, []);

  return (
    <div>
      <h1>To-Do List</h1>
      {tasks.map(task => (
        <div key={task.id}>
          <p>{task.title}</p>
          <button>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default ToDoList;