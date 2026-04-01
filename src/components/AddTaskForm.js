// AddTaskForm.js
import React, { useState } from 'react';
import axios from 'axios';

const AddTaskForm = () => {
  const [title, setTitle] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('/api/tasks', { title })
      .then(res => {
        console.log('Task added!');
      })
      .catch(err => {
        console.log(err);
      });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type='text' value={title} onChange={e => setTitle(e.target.value)} />
      <button type='submit'>Add Task</button>
    </form>
  );
};

export default AddTaskForm;