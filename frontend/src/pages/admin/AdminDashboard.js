import React, { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import { adminAPI } from '../../api/endpoints';

export default function AdminDashboard() {
  const [stats, setStats] = useState({});
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([adminAPI.getStats(), adminAPI.getAllComplaints()])
      .then(([s, c]) => { setStats(s.data); setComplaints(c.data.slice(0, 5)); })
      .finally(() => setLoading(false));
  }, []);

  const pending    = complaints.filter(c => c.status === 'PENDING').length;
  const inProgress = complaints.filter(c => c.status === 'IN_PROGRESS').length;

  if (loading) return <Layout title="Admin Dashboard"><div className="loading"><div className="spinner" /></div></Layout>;

  return (
    <Layout title="Admin Dashboard">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats.totalComplaints}</div>
          <div className="stat-label">Total Complaints</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.totalUsers}</div>
          <div className="stat-label">Registered Users</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.totalPayments}</div>
          <div className="stat-label">Total Payments</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{pending}</div>
          <div className="stat-label">Pending Complaints</div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">Recent Complaints</div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Title</th><th>Category</th><th>User</th><th>Status</th><th>Date</th></tr>
            </thead>
            <tbody>
              {complaints.map(c => (
                <tr key={c.id}>
                  <td>{c.title}</td>
                  <td>{c.category}</td>
                  <td>{c.userName}</td>
                  <td>
                    <span className={`badge badge-${c.status === 'PENDING' ? 'pending' : c.status === 'IN_PROGRESS' ? 'progress' : 'resolved'}`}>
                      {c.status}
                    </span>
                  </td>
                  <td>{new Date(c.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
