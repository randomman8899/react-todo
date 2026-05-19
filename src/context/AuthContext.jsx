import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('currentUser');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (e) {
      console.error('Error parsing currentUser from localStorage:', e);
      return null;
    }
  });

  const [users, setUsers] = useState(() => {
    try {
      const savedUsers = localStorage.getItem('users');
      return savedUsers ? JSON.parse(savedUsers) : [];
    } catch (e) {
      console.error('Error parsing users from localStorage:', e);
      return [];
    }
  });

  // Sync users list to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  // Sync currentUser to localStorage whenever it changes
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('currentUser');
    }
  }, [currentUser]);

  // Register user
  const registerUser = (fullName, email, password) => {
    const emailLower = email.toLowerCase().trim();
    const userExists = users.some(u => u.email.toLowerCase() === emailLower);
    
    if (userExists) {
      return { success: false, message: 'An account with this email already exists.' };
    }

    const newUser = {
      fullName: fullName.trim(),
      email: emailLower,
      password: password // In a real app, this would be hashed
    };

    setUsers(prevUsers => [...prevUsers, newUser]);
    return { success: true, message: 'Account created successfully!' };
  };

  // Login user
  const loginUser = (email, password) => {
    const emailLower = email.toLowerCase().trim();
    const foundUser = users.find(u => u.email.toLowerCase() === emailLower);

    if (!foundUser) {
      return { success: false, message: 'Account not found. Please register first.' };
    }

    if (foundUser.password !== password) {
      return { success: false, message: 'Incorrect password.' };
    }

    setCurrentUser({
      fullName: foundUser.fullName,
      email: foundUser.email
    });
    return { success: true, message: 'Login successful!' };
  };

  // Logout user
  const logoutUser = () => {
    setCurrentUser(null);
  };

  // Reset password
  const resetPassword = (email, newPassword) => {
    const emailLower = email.toLowerCase().trim();
    const foundUserIndex = users.findIndex(u => u.email.toLowerCase() === emailLower);

    if (foundUserIndex === -1) {
      return { success: false, message: 'Account with this email does not exist.' };
    }

    setUsers(prevUsers => {
      const updated = [...prevUsers];
      updated[foundUserIndex] = {
        ...updated[foundUserIndex],
        password: newPassword
      };
      return updated;
    });

    return { success: true, message: 'Password reset successfully!' };
  };

  return (
    <AuthContext.Provider value={{ currentUser, users, register: registerUser, login: loginUser, logout: logoutUser, resetPassword }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
