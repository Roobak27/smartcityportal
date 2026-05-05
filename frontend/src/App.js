import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { PrivateRoute, AdminRoute } from './components/PrivateRoute';

import Login         from './pages/Login';
import Register      from './pages/Register';
import Dashboard     from './pages/Dashboard';
import Complaints    from './pages/Complaints';
import Payments      from './pages/Payments';
import Services      from './pages/Services';
import Announcements from './pages/Announcements';
import Feedback      from './pages/Feedback';

import AdminDashboard     from './pages/admin/AdminDashboard';
import AdminComplaints    from './pages/admin/AdminComplaints';
import AdminUsers         from './pages/admin/AdminUsers';
import AdminAnnouncements from './pages/admin/AdminAnnouncements';
import AdminPayments      from './pages/admin/AdminPayments';
import AdminServices      from './pages/admin/AdminServices';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* User routes */}
          <Route path="/dashboard"     element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/complaints"    element={<PrivateRoute><Complaints /></PrivateRoute>} />
          <Route path="/payments"      element={<PrivateRoute><Payments /></PrivateRoute>} />
          <Route path="/services"      element={<PrivateRoute><Services /></PrivateRoute>} />
          <Route path="/announcements" element={<PrivateRoute><Announcements /></PrivateRoute>} />
          <Route path="/feedback"      element={<PrivateRoute><Feedback /></PrivateRoute>} />

          {/* Admin routes */}
          <Route path="/admin"                  element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/admin/complaints"       element={<AdminRoute><AdminComplaints /></AdminRoute>} />
          <Route path="/admin/users"            element={<AdminRoute><AdminUsers /></AdminRoute>} />
          <Route path="/admin/announcements"    element={<AdminRoute><AdminAnnouncements /></AdminRoute>} />
          <Route path="/admin/payments"         element={<AdminRoute><AdminPayments /></AdminRoute>} />
          <Route path="/admin/services"         element={<AdminRoute><AdminServices /></AdminRoute>} />

          {/* Default */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
