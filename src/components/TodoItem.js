// TodoItem.js
import React, { useState } from 'react';

const TodoItem = ({ todo, deleteTodo, updateTodo }) => {
  const [editable, setEditable] = useState(false);
  const [updatedText, setUpdatedText] = useState(todo.text);

  const handleUpdate = () => {
    updateTodo(todo.id, updatedText);
    setEditable(false);
  };

  return (
    <div>
      {editable ? (
        <input type='text' value={updatedText} onChange={(e) => setUpdatedText(e.target.value)} />
      ) : (
        <div>{todo.text}</div>
      )}
      <button onClick={() => setEditable(!editable)}>Edit</button>
      <button onClick={() => deleteTodo(todo.id)}>Delete</button>
      <button onClick={handleUpdate}>Update</button>
    </div>
  );
};

export default TodoItem;
