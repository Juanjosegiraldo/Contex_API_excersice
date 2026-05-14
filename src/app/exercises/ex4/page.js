"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function TodoApp() {
  const [tasks, setTasks] = useState([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [filter, setFilter] = useState('todas'); // todas, pendientes, completadas
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('todo-tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever tasks change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('todo-tasks', JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (newTaskTitle.trim() === '') return;

    const newTask = {
      id: Date.now().toString(),
      title: newTaskTitle.trim(),
      completed: false
    };

    setTasks([...tasks, newTask]);
    setNewTaskTitle('');
  };

  const handleToggleTask = (id) => {
    setTasks(prevTasks => 
      prevTasks.map(task => 
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (id) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  };

  // Derived data based on filter
  const filteredTasks = tasks.filter(task => {
    if (filter === 'pendientes') return !task.completed;
    if (filter === 'completadas') return task.completed;
    return true; // 'todas'
  });

  // Don't render until localStorage is loaded to avoid hydration mismatch
  if (!isLoaded) return null;

  return (
    <div className="exercise-wrapper glass">
      <Link href="/" className="back-link">← Back to Dashboard</Link>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>4. Todo App</h2>

      <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        <input 
          type="text" 
          className="input" 
          style={{ flexGrow: 1 }}
          placeholder="Nueva tarea..." 
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
        />
        <button type="submit" className="btn">Agregar</button>
      </form>

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
        <button 
          className="btn" 
          style={{ opacity: filter === 'todas' ? 1 : 0.6 }} 
          onClick={() => setFilter('todas')}
        >
          Todas
        </button>
        <button 
          className="btn" 
          style={{ opacity: filter === 'pendientes' ? 1 : 0.6 }} 
          onClick={() => setFilter('pendientes')}
        >
          Pendientes
        </button>
        <button 
          className="btn" 
          style={{ opacity: filter === 'completadas' ? 1 : 0.6 }} 
          onClick={() => setFilter('completadas')}
        >
          Completadas
        </button>
      </div>

      <ul className="item-list">
        {filteredTasks.map(task => (
          <li key={task.id} className="item-row glass" style={{ marginBottom: '0.5rem', opacity: task.completed ? 0.6 : 1 }}>
            <div className="flex-gap">
              <input 
                type="checkbox" 
                checked={task.completed} 
                onChange={() => handleToggleTask(task.id)} 
                style={{ transform: 'scale(1.2)' }}
              />
              <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
                {task.title}
              </span>
            </div>
            <button onClick={() => handleDeleteTask(task.id)} className="btn danger" style={{ padding: '0.25rem 0.75rem' }}>
              Eliminar
            </button>
          </li>
        ))}
        {filteredTasks.length === 0 && (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No hay tareas aquí.</p>
        )}
      </ul>
    </div>
  );
}
