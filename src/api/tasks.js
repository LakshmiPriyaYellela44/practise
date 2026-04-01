// tasks.js
const express = require('express');
const router = express.Router();

let tasks = [];
let taskId = 1;

router.get('/', (req, res) => {
  res.json(tasks);
});

router.post('/', (req, res) => {
  const { title } = req.body;
  const newTask = { id: taskId, title };
  tasks.push(newTask);
  taskId++;
  res.send('Task added!');
});

module.exports = router;