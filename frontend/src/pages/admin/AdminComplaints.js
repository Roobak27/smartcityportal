import React, { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import { adminAPI } from '../../api/endpoints';

const STATUSES = ['PENDING', 'IN_PROGRESS', 'RESOLVED'];
const statusClass = s => s === 'PENDING' ? 'pending' : s === 'IN_PROGRESS' ? 'progress' : 'resolved';

export default function AdminComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminAPI.getAllComplaints().then(r => setComplaints(r.data)).finally(() => setLoading(false));
  }, []);

  async function updateStatus(id, status) {
    const { data } = await adminAPI.updateStatus(id, status);
    setComplaints(complaints.map(c => c.id === id ? data : c));
  }

  const displayed = filter === 'ALL' ? complaints : complaints.filter(c => c.status === filter);

  return (
    <Layout title="Manage Complaints">
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {['ALL', ...STATUSES].map(s => (
          <button key={s} className={`btn btn-sm ${filter === s ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter(s)}>{s}</button>
        ))}
        <span style={{ marginLeft: 'auto', color: '#718096', fontSize: '0.875rem', alignSelf: 'center' }}>
          {displayed.length} complaint(s)
        </span>
      </div>

      {loading ? <div className="loading"><div className="spinner" /></div> : (
        <div className="card">
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>ID</th><th>Title</th><th>Category</th><th>User</th><th>Status</th><th>Audio</th><th>Update Status</th></tr>
              </thead>
              <tbody>
                {displayed.map(c => (
                  <tr key={c.id}>
                    <td>#{c.id}</td>
                    <td>
                      <div>{c.title}</div>
                      <div style={{ fontSize: '0.8rem', color: '#718096' }}>{c.description.substring(0, 60)}...</div>
                    </td>
                    <td>{c.category}</td>
                    <td>{c.userName}</td>
                    <td><span className={`badge badge-${statusClass(c.status)}`}>{c.status}</span></td>
                    <td>
                      {c.audioUrl
                        ? <audio src={c.audioUrl} controls style={{ height: 30, width: 150 }} />
                        : <span style={{ color: '#a0aec0', fontSize: '0.8rem' }}>—</span>}
                    </td>
                    <td>
                      <select value={c.status} onChange={e => updateStatus(c.id, e.target.value)}
                        style={{ padding: '4px 8px', borderRadius: 6, border: '1px solid #e2e8f0', fontSize: '0.8rem' }}>
                        {STATUSES.map(s => <option key={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </Layout>
  );
}
