// This file contains API calls for handling tasks
const baseUrl = 'http://localhost:3001/tasks';

export const getTasks = async () => {
  const response = await fetch(baseUrl);
  const data = await response.json();
  return data;
};

export const addTask = async (task) => {
  const response = await fetch(baseUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ text: task })
  });
  const data = await response.json();
  return data;
};

export const deleteTask = async (id) => {
  const response = await fetch(`${baseUrl}/${id}`, {
    method: 'DELETE'
  });
  return response.ok;
};