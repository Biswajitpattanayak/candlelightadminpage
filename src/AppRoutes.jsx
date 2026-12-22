// src/AppRoutes.jsx
import React, { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import MainLayout from './components/common/MainLayout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

// ✅ Import all pages
import MainPage from "./pages/student/MainPage";
import Teachers from './pages/teacher/Teachers';
import Agents from './pages/Agents';  // ✅ Correct path
import Transactions from './pages/Transactions';
import Settings from './pages/setting';  // ✅ Correct path (folder with index.jsx)
import Approvals from './pages/Approvals';
import MainReminder from './pages/ReminderDays/MainReminder';

// ✅ Import Class Management Pages
import Boards from './pages/classmanagment/Boards';
import Classes from './pages/classmanagment/Classes';
import Subjects from './pages/classmanagment/Subjects';

import QuestionUpload from "./pages/teacher/QuestionUpload"

function AppRoutes() {
  const { isAuthenticated, userRole, loading } = useContext(AuthContext);

  console.log('🔍 AppRoutes - isAuthenticated:', isAuthenticated);
  console.log('🔍 AppRoutes - userRole:', userRole);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" />} />
        
        {/* Dashboard - All roles can access */}
        <Route path="dashboard" element={<Dashboard />} />
        
        {/* Admin & Super Admin Routes */}
        <Route 
          path="students" 
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <MainPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="teachers" 
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <Teachers />
            </ProtectedRoute>
          } 
        />

        {/* ✅ Questions Upload Route */}
<Route 
  path="questions-upload" 
  element={
    <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
      <QuestionUpload />
    </ProtectedRoute>
  } 
/>

        <Route 
          path="transactions" 
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <Transactions />
            </ProtectedRoute>
          } 
        />
        
        {/* ✅ Management Routes */}
        <Route 
          path="boards" 
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <Boards />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="classes" 
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <Classes />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="subjects" 
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <Subjects />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="reminder-days" 
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <MainReminder />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="approvals" 
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <Approvals />
            </ProtectedRoute>
          } 
        />
        
        {/* ✅ Agents & Settings - Both Admin and Super Admin can access */}
        <Route 
          path="agents" 
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <Agents />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="settings" 
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <Settings />
            </ProtectedRoute>
          } 
        />
      </Route>
    </Routes>
  );
}

export default AppRoutes;