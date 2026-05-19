import React from 'react';

const TodoCard = ({ todo }) => {
  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="todo-card glass">
      <div>
        <div className="todo-card-header">
          <h3 className="todo-title">{todo.title}</h3>
          <div className="badges">
            <span className={`badge badge-${todo.visibility}`}>
              {todo.visibility}
            </span>
            <span className={`badge badge-${todo.status}`}>
              {todo.status}
            </span>
          </div>
        </div>

        <p className="todo-desc">{todo.description || 'No description provided.'}</p>
      </div>

      <div className="todo-meta">
        {todo.location && (
          <div className="meta-item">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
            <span>{todo.location}</span>
          </div>
        )}
        
        <div className="meta-item">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
          </svg>
          <span>Due: {formatDate(todo.dueDate)}</span>
        </div>

        <div className="meta-item" style={{ marginTop: '4px', fontSize: '0.75rem', opacity: 0.8 }}>
          <span>Created by: {todo.createdBy}</span>
        </div>
      </div>
    </div>
  );
};

export default TodoCard;
