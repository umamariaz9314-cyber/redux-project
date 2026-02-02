import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTodo, deleteTodo, toggleTodo } from './todosSlice';

function TodoList() {
  const [inputValue, setInputValue] = useState('');
  
  
  const todos = useSelector((state) => state.todos.todos);
  
  
  const dispatch = useDispatch();

  
  const handleAddTodo = () => {
    if (inputValue.trim()) {
      dispatch(addTodo(inputValue));  
      setInputValue('');               
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
      <h1>📝 Redux Toolkit Todo App</h1>
      
      {/* Input aur Add button */}
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter todo..."
          style={{ padding: '10px', width: '70%', fontSize: '16px' }}
          onKeyPress={(e) => e.key === 'Enter' && handleAddTodo()}
        />
        <button 
          onClick={handleAddTodo}
          style={{ padding: '10px 20px', marginLeft: '10px', fontSize: '16px' }}
        >
          Add
        </button>
      </div>

      {/* Todos list */}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map((todo) => (
          <li 
            key={todo.id}
            style={{
              padding: '15px',
              marginBottom: '10px',
              background: '#f0f0f0',
              borderRadius: '5px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <span
              onClick={() => dispatch(toggleTodo(todo.id))}
              style={{
                textDecoration: todo.completed ? 'line-through' : 'none',
                cursor: 'pointer',
                flex: 1,
                color: todo.completed ? '#888' : '#000'
              }}
            >
              {todo.text}
            </span>
            
            <button
              onClick={() => dispatch(deleteTodo(todo.id))}
              style={{
                padding: '5px 15px',
                background: '#ff4444',
                color: 'white',
                border: 'none',
                borderRadius: '3px',
                cursor: 'pointer'
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {/* Empty state */}
      {todos.length === 0 && (
        <p style={{ textAlign: 'center', color: '#999' }}>
          No todos yet. Add one above! 👆
        </p>
      )}
    </div>
  );
}

export default TodoList;