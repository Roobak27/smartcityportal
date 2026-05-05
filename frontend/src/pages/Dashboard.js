import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { complaintAPI, paymentAPI, announcementAPI } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [payments, setPayments] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      complaintAPI.getMine(),
      paymentAPI.getMine(),
      announcementAPI.getAll(),
    ]).then(([c, p, a]) => {
      setComplaints(c.data);
      setPayments(p.data);
      setAnnouncements(a.data.slice(0, 3));
    }).finally(() => setLoading(false));
  }, []);

  const pending   = complaints.filter(c => c.status === 'PENDING').length;
  const resolved  = complaints.filter(c => c.status === 'RESOLVED').length;
  const totalPaid = payments.reduce((s, p) => s + parseFloat(p.amount), 0);

  if (loading) return <Layout title="Dashboard"><div className="loading"><div className="spinner"/></div></Layout>;

  return (
    <Layout title="Dashboard">
      <p style={{ marginBottom: 20, color: '#718096' }}>Welcome back, <strong>{user?.name}</strong>!</p>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{complaints.length}</div>
          <div className="stat-label">Total Complaints</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{pending}</div>
          <div className="stat-label">Pending</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{resolved}</div>
          <div className="stat-label">Resolved</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">₹{totalPaid.toFixed(0)}</div>
          <div className="stat-label">Total Paid</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div className="card">
          <div className="card-title">Recent Complaints</div>
          {complaints.slice(0, 4).length === 0
            ? <p style={{ color: '#a0aec0', fontSize: '0.875rem' }}>No complaints yet. <Link to="/complaints">Raise one</Link></p>
            : complaints.slice(0, 4).map(c => (
              <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f0f4f8' }}>
                <span style={{ fontSize: '0.875rem' }}>{c.title}</span>
                <span className={`badge badge-${c.status === 'PENDING' ? 'pending' : c.status === 'IN_PROGRESS' ? 'progress' : 'resolved'}`}>
                  {c.status}
                </span>
              </div>
            ))
          }
        </div>

        <div className="card">
          <div className="card-title">📢 Latest Announcements</div>
          {announcements.length === 0
            ? <p style={{ color: '#a0aec0', fontSize: '0.875rem' }}>No announcements</p>
            : announcements.map(a => (
              <div key={a.id} className="announcement-item" style={{ marginBottom: 8 }}>
                <h4 style={{ fontSize: '0.9rem' }}>{a.title}</h4>
                <p style={{ fontSize: '0.8rem' }}>{a.content.substring(0, 80)}...</p>
              </div>
            ))
          }
        </div>
      </div>

      <div className="card" style={{ marginTop: 20 }}>
        <div className="card-title">Quick Actions</div>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Link to="/complaints" className="btn btn-primary">📋 Raise Complaint</Link>
          <Link to="/payments" className="btn btn-success">💳 Pay Bill</Link>
          <Link to="/services" className="btn btn-secondary">🏥 City Services</Link>
          <Link to="/feedback" className="btn btn-secondary">⭐ Give Feedback</Link>
        </div>
      </div>
    </Layout>
  );
}
