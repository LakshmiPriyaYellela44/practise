// todo.js - Mock API for Todo App
let TODOS = [
  { id: 1, text: 'Create a new project', completed: false },
  { id: 2, text: 'Build the frontend', completed: false },
  { id: 3, text: 'Implement backend logic', completed: false },
  { id: 4, text: 'Deploy the app', completed: false }
];

export const getTodos = () => {
  return TODOS;
};

export const addTodo = (text) => {
  const newTodo = {
    id: TODOS.length + 1,
    text,
    completed: false
  };
  TODOS.push(newTodo);
};

export const deleteTodo = (id) => {
  TODOS = TODOS.filter(todo => todo.id !== id);
};

export const updateTodo = (id, newText) => {
  const todoToUpdate = TODOS.find(todo => todo.id === id);
  if (todoToUpdate) {
    todoToUpdate.text = newText;
  };
};
