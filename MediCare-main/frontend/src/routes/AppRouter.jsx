import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PrivateRoute from './PrivateRoute';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

// Pages
import LandingPage from '../pages/LandingPage';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Dashboard from '../pages/Dashboard';
import Prescriptions from '../pages/Prescriptions';
import Inventory from '../pages/Inventory';
import Reports from '../pages/Reports';
import AdminUsers from '../pages/AdminUsers';

const AppRouter = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      {isAuthenticated && <Navbar />}
      <div className="flex">
        {isAuthenticated && <Sidebar />}
        <main className={`flex-1 ${isAuthenticated ? 'ml-64 mt-16' : ''}`}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            <Route path="/dashboard" element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            } />
            
            <Route path="/prescriptions" element={
              <PrivateRoute allowedRoles={['doctor', 'patient', 'pharmacist']}>
                <Prescriptions />
              </PrivateRoute>
            } />
            
            <Route path="/inventory" element={
              <PrivateRoute allowedRoles={['pharmacist', 'admin']}>
                <Inventory />
              </PrivateRoute>
            } />
            
            <Route path="/reports" element={
              <PrivateRoute allowedRoles={['admin', 'doctor']}>
                <Reports />
              </PrivateRoute>
            } />
            
            <Route path="/admin/users" element={
              <PrivateRoute allowedRoles={['admin']}>
                <AdminUsers />
              </PrivateRoute>
            } />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default AppRouter;