import React, { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import { adminAPI } from '../../api/endpoints';

export default function AdminAnnouncements() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title: '', content: '' });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    adminAPI.getAllComplaints(); // warm up
    fetchAnnouncements();
  }, []);

  async function fetchAnnouncements() {
    const { data } = await (await import('../../api/endpoints')).announcementAPI.getAll();
    setItems(data);
    setLoading(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(''); setSubmitting(true);
    try {
      const { data } = await adminAPI.createAnnouncement(form);
      setItems([data, ...items]);
      setForm({ title: '', content: '' });
    } catch (err) {
      setError(err.response?.data?.error || 'Failed');
    } finally { setSubmitting(false); }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this announcement?')) return;
    await adminAPI.deleteAnnouncement(id);
    setItems(items.filter(a => a.id !== id));
  }

  return (
    <Layout title="Announcements">
      {error && <div className="alert alert-error">{error}</div>}
      <div className="card">
        <div className="card-title">Post New Announcement</div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>
            <input value={form.title} required onChange={e => setForm({ ...form, title: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Content</label>
            <textarea value={form.content} required onChange={e => setForm({ ...form, content: e.target.value })} />
          </div>
          <button className="btn btn-primary" type="submit" disabled={submitting}>
            {submitting ? 'Posting...' : '📢 Post Announcement'}
          </button>
        </form>
      </div>

      <div className="card">
        <div className="card-title">All Announcements</div>
        {loading ? <div className="loading"><div className="spinner" /></div>
          : items.length === 0 ? <p style={{ color: '#a0aec0' }}>No announcements yet.</p>
          : items.map(a => (
            <div key={a.id} className="announcement-item" style={{ position: 'relative' }}>
              <button className="btn btn-danger btn-sm"
                style={{ position: 'absolute', top: 12, right: 12 }}
                onClick={() => handleDelete(a.id)}>Delete</button>
              <h4>{a.title}</h4>
              <p>{a.content}</p>
              <div className="meta">{new Date(a.createdAt).toLocaleDateString()}</div>
            </div>
          ))
        }
      </div>
    </Layout>
  );
}
