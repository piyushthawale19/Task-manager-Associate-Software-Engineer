import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <div className="flex h-screen items-center justify-center font-semibold text-gray-600">Loading...</div>;

  return user ? children : <Navigate to="/login" />;
};

export default PrivateRoute;
