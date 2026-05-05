import React from 'react';
import { useAuth } from '../context/AuthContext';
import Sidebar from './Sidebar';

export default function Layout({ title, children }) {
  const { user, isAdmin } = useAuth();
  return (
    <div className="layout">
      <Sidebar />
      <div className="main-content">
        <div className="topbar">
          <h1>{title}</h1>
          <div className="user-info">
            <span>{user?.name}</span>
            <span className="user-badge">{isAdmin ? 'Admin' : 'User'}</span>
          </div>
        </div>
        <div className="page-body">{children}</div>
      </div>
    </div>
  );
}
