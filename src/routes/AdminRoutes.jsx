import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const AdminRoutes = () => {
  const { user, loading } = useAuth();

  if (loading) return null;

  // Check for admin role
  const isAdmin = user?.role === 'admin' || user?.isAdmin;

  return isAdmin ? <Outlet /> : <Navigate to="/dashboard" replace />;
};

export default AdminRoutes;