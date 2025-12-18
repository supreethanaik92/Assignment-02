import React, { useState } from 'react';
import TodoInput from './TodoInput';
import TodoList from './TodoList';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false
    };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const completeAll = () => {
    setTodos(todos.map(todo => ({ ...todo, completed: true })));
  };

  return (
    <div className="app">
      <div className="container">
        <h1>My Todo List</h1>
        <TodoInput onAddTodo={addTodo} />
        {todos.length > 0 && (
          <button onClick={completeAll} className="complete-all-btn">
            Complete All
          </button>
        )}
        <TodoList 
          todos={todos} 
          onToggleTodo={toggleTodo} 
          onDeleteTodo={deleteTodo} 
        />
      </div>
    </div>
  );
}

export default App;