import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import TodoCard from '../components/TodoCard';

const Dashboard = () => {
  const { currentUser } = useAuth();
  
  // List of all todos
  const [todos, setTodos] = useState([]);
  
  // Form states
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [visibility, setVisibility] = useState('private');

  // Form validation errors
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState('');

  // Tab state: 'all' | 'my-tasks' | 'public-tasks'
  const [activeTab, setActiveTab] = useState('all');

  // Load todos from localStorage on mount
  useEffect(() => {
    try {
      const savedTodos = localStorage.getItem('todos');
      if (savedTodos) {
        setTodos(JSON.parse(savedTodos));
      }
    } catch (e) {
      console.error('Error loading todos in Dashboard:', e);
    }
  }, []);

  // Save todos to localStorage when they change
  const saveTodos = (updatedTodos) => {
    setTodos(updatedTodos);
    localStorage.setItem('todos', JSON.stringify(updatedTodos));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!title.trim()) {
      newErrors.title = 'Title is required.';
    }
    if (!dueDate) {
      newErrors.dueDate = 'Due Date is required.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreateTodo = (e) => {
    e.preventDefault();
    setSuccessMsg('');
    setErrors({});

    if (!validateForm()) return;

    const newTodo = {
      title: title.trim(),
      location: location.trim(),
      description: description.trim(),
      dueDate,
      status: 'incompleted', // Default status is incompleted
      createdAt: new Date().toISOString(),
      createdBy: currentUser.email,
      visibility // 'private' or 'public'
    };

    const updatedTodos = [newTodo, ...todos];
    saveTodos(updatedTodos);

    // Reset form
    setTitle('');
    setLocation('');
    setDescription('');
    setDueDate('');
    setVisibility('private');

    setSuccessMsg('Todo task created successfully!');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  // Filter rules:
  // - Logged-in user sees: Their own private/public todos AND all other public todos.
  const accessibleTodos = todos.filter(todo => {
    return todo.createdBy === currentUser.email || todo.visibility === 'public';
  });

  // Apply tab filters
  const filteredTodos = accessibleTodos.filter(todo => {
    if (activeTab === 'my-tasks') {
      return todo.createdBy === currentUser.email;
    }
    if (activeTab === 'public-tasks') {
      return todo.visibility === 'public';
    }
    // 'all' tab shows all accessible (my tasks + all other public tasks)
    return true;
  });

  // Sort: newest first
  filteredTodos.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return (
    <div className="container">
      {/* Header */}
      <header className="page-header">
        <h1 className="page-title">Personal Workspace</h1>
        <p className="page-subtitle">Welcome, {currentUser.fullName}. Manage your private lists or share public milestones.</p>
      </header>

      {/* Grid Layout */}
      <div className="dashboard-grid">
        
        {/* Left Side: Create Todo Form */}
        <section className="sidebar-form glass">
          <h2 className="page-title" style={{ fontSize: '1.4rem', marginBottom: '1.5rem' }}>Create New Todo</h2>
          
          {successMsg && (
            <div className="alert alert-success">
              <span>✨ {successMsg}</span>
            </div>
          )}

          <form onSubmit={handleCreateTodo} noValidate>
            <div className="form-group">
              <label className="form-label">Task Title</label>
              <input
                type="text"
                className={`form-input ${errors.title ? 'input-error' : ''}`}
                placeholder="e.g., Complete Project Presentation"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              {errors.title && <span className="error-text">{errors.title}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Location</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g., Office, Home, Remote"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Due Date</label>
              <input
                type="date"
                className={`form-input ${errors.dueDate ? 'input-error' : ''}`}
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
              {errors.dueDate && <span className="error-text">{errors.dueDate}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea
                className="form-input"
                style={{ resize: 'vertical', minHeight: '80px' }}
                placeholder="Describe your task objectives..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Visibility</label>
              <div className="radio-group-container">
                <label className="radio-option">
                  <input
                    type="radio"
                    name="visibility"
                    value="private"
                    checked={visibility === 'private'}
                    onChange={() => setVisibility('private')}
                  />
                  <span>🔒 Private (Only me)</span>
                </label>
                <label className="radio-option">
                  <input
                    type="radio"
                    name="visibility"
                    value="public"
                    checked={visibility === 'public'}
                    onChange={() => setVisibility('public')}
                  />
                  <span>🌐 Public (Everyone)</span>
                </label>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: '0.5rem' }}>
              Add Todo Task
            </button>
          </form>
        </section>

        {/* Right Side: Todos List */}
        <section>
          {/* Filtering bar */}
          <div className="filter-bar">
            <div className="tabs">
              <button 
                className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
                onClick={() => setActiveTab('all')}
              >
                All Accessible
              </button>
              <button 
                className={`tab-btn ${activeTab === 'my-tasks' ? 'active' : ''}`}
                onClick={() => setActiveTab('my-tasks')}
              >
                My Tasks
              </button>
              <button 
                className={`tab-btn ${activeTab === 'public-tasks' ? 'active' : ''}`}
                onClick={() => setActiveTab('public-tasks')}
              >
                Public Tasks
              </button>
            </div>
            
            <div className="todo-count">
              Showing <strong>{filteredTodos.length}</strong> tasks
            </div>
          </div>

          {/* List display */}
          {filteredTodos.length > 0 ? (
            <div className="todo-grid">
              {filteredTodos.map((todo, idx) => (
                <TodoCard key={todo.createdAt + '-' + idx} todo={todo} />
              ))}
            </div>
          ) : (
            <div className="empty-state glass" style={{ minHeight: '300px' }}>
              <div className="empty-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{ width: '40px', height: '40px' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 13.5V3.75m0 9.75a1.5 1.5 0 010 3m0-3a1.5 1.5 0 000 3m0 3.75V16.5m12-3V3.75m0 9.75a1.5 1.5 0 010 3m0-3a1.5 1.5 0 000 3m0 3.75V16.5m-6-9V3.75m0 3.75a1.5 1.5 0 010 3m0-3a1.5 1.5 0 000 3m0 9.75V10.5" />
                </svg>
              </div>
              <p className="empty-text">No tasks found matching this criteria.</p>
            </div>
          )}
        </section>

      </div>
    </div>
  );
};

export default Dashboard;
