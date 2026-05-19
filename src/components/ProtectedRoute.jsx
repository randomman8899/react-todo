import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { currentUser } = useAuth();

  if (!currentUser) {
    // Redirect to the login page if there is no logged-in user
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
