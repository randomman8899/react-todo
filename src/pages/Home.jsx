import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import TodoCard from '../components/TodoCard';

const Home = () => {
  const { currentUser } = useAuth();
  const [publicTodos, setPublicTodos] = useState([]);

  useEffect(() => {
    // Load todos from localStorage
    try {
      const savedTodos = localStorage.getItem('todos');
      const allTodos = savedTodos ? JSON.parse(savedTodos) : [];
      // Filter for only public todos
      const filtered = allTodos.filter(todo => todo.visibility === 'public');
      
      // Sort by creation date (newest first)
      filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setPublicTodos(filtered);
    } catch (e) {
      console.error('Error loading todos in Home page:', e);
      setPublicTodos([]);
    }
  }, []);

  return (
    <div className="container">
      {/* Hero Welcome Section */}
      <header className="page-header" style={{ textAlign: 'center', margin: '3rem 0' }}>
        <h1 className="page-title" style={{ fontSize: '3rem', marginBottom: '1rem' }}>
          Organize Your Tasks, <span style={{ background: 'var(--primary-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Beautifully</span>
        </h1>
        <p className="page-subtitle" style={{ maxWidth: '600px', margin: '0 auto 2rem auto', fontSize: '1.2rem' }}>
          Create lists, set due dates, manage tasks privately, or share public tasks with the community.
        </p>

        <div>
          {currentUser ? (
            <Link to="/dashboard" className="btn btn-primary" style={{ padding: '0.8rem 2rem', fontSize: '1.05rem' }}>
              Go to Dashboard
            </Link>
          ) : (
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <Link to="/login" className="btn btn-secondary" style={{ padding: '0.8rem 2rem', fontSize: '1.05rem' }}>
                Sign In
              </Link>
              <Link to="/register" className="btn btn-primary" style={{ padding: '0.8rem 2rem', fontSize: '1.05rem' }}>
                Get Started Free
              </Link>
            </div>
          )}
        </div>
      </header>

      {/* Public Tasks Section */}
      <section style={{ marginTop: '4rem' }}>
        <div className="page-header">
          <h2 className="page-title" style={{ fontSize: '1.75rem' }}>Public Task Sphere</h2>
          <p className="page-subtitle">Browse tasks shared by our members publicly</p>
        </div>

        {publicTodos.length > 0 ? (
          <div className="todo-grid">
            {publicTodos.map((todo, idx) => (
              <TodoCard key={todo.createdAt + '-' + idx} todo={todo} />
            ))}
          </div>
        ) : (
          <div className="empty-state glass">
            <div className="empty-icon">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{ width: '48px', height: '48px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.375c.9 0 1.625-.725 1.625-1.625V13c0-.9-.725-1.625-1.625-1.625H9M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z" />
              </svg>
            </div>
            <p className="empty-text">No public tasks have been posted yet.</p>
            {!currentUser && (
              <Link to="/register" className="auth-link" style={{ fontSize: '0.95rem' }}>
                Register now to create the first one!
              </Link>
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
