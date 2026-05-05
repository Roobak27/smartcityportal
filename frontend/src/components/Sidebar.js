import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const userLinks = [
  { to: '/dashboard',    label: 'Dashboard',     icon: '🏠' },
  { to: '/complaints',   label: 'My Complaints',  icon: '📋' },
  { to: '/payments',     label: 'Bill Payments',  icon: '💳' },
  { to: '/services',     label: 'City Services',  icon: '🏥' },
  { to: '/announcements',label: 'Announcements',  icon: '📢' },
  { to: '/feedback',     label: 'Feedback',       icon: '⭐' },
];

const adminLinks = [
  { to: '/admin',            label: 'Admin Dashboard', icon: '📊' },
  { to: '/admin/complaints', label: 'All Complaints',  icon: '📋' },
  { to: '/admin/users',      label: 'Manage Users',    icon: '👥' },
  { to: '/admin/payments',   label: 'Payments',        icon: '💳' },
  { to: '/admin/announcements', label: 'Announcements', icon: '📢' },
  { to: '/admin/services',   label: 'City Services',   icon: '🏥' },
];

export default function Sidebar() {
  const { user, logout, isAdmin } = useAuth();
  const links = isAdmin ? adminLinks : userLinks;

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        Smart <span>City</span> Portal
      </div>
      <nav>
        {links.map(l => (
          <NavLink key={l.to} to={l.to} end={l.to === '/dashboard' || l.to === '/admin'}
            className={({ isActive }) => isActive ? 'active' : ''}>
            <span>{l.icon}</span> {l.label}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div style={{ fontSize: '0.8rem', marginBottom: 8, opacity: 0.7 }}>
          {user?.name}
        </div>
        <button onClick={logout}>🚪 Logout</button>
      </div>
    </aside>
  );
}
