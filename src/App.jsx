import { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import Environment from './components/Environment';
import DateTime from './components/DateTime';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  const addTask = (text) => {
    const newTask = {
      id: crypto.randomUUID(),
      text,
      completed: false
    };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const editTask = (id, newText) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, text: newText } : task
    ));
  };

  const completedCount = tasks.filter(task => task.completed).length;

  return (
    <>
      <Environment 
        isDarkMode={isDarkMode} 
        toggleTheme={() => setIsDarkMode(prev => !prev)} 
      />
      <DateTime />
      <div className="app-container">
        <header className="app-header">
        <h1>Minhas Tarefas</h1>
        <p className="task-stats">
          {completedCount} de {tasks.length} concluídas
        </p>
      </header>
      
      <main className="app-main">
        <TodoForm addTask={addTask} />
        <TodoList 
          tasks={tasks} 
          toggleTask={toggleTask} 
          deleteTask={deleteTask}
          editTask={editTask}
        />
      </main>
      </div>
    </>
  );
}

export default App;
