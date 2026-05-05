import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import VoiceRecorder from '../components/VoiceRecorder';
import { complaintAPI } from '../api/endpoints';

const CATEGORIES = ['WATER', 'ROADS', 'ELECTRICITY', 'GARBAGE', 'OTHER'];

const statusClass = s => s === 'PENDING' ? 'pending' : s === 'IN_PROGRESS' ? 'progress' : 'resolved';

export default function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', category: 'WATER', address: '' });
  const [image, setImage] = useState(null);
  const [audio, setAudio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => { fetchComplaints(); }, []);

  async function fetchComplaints() {
    try {
      const { data } = await complaintAPI.getMine();
      setComplaints(data);
    } finally { setLoading(false); }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(''); setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('data', new Blob([JSON.stringify(form)], { type: 'application/json' }));
      if (image) fd.append('image', image);
      if (audio) fd.append('audio', audio);
      const { data } = await complaintAPI.create(fd);
      setComplaints([data, ...complaints]);
      setShowForm(false);
      setForm({ title: '', description: '', category: 'WATER', address: '' });
      setImage(null); setAudio(null);
      setSuccess('Complaint submitted successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to submit complaint');
    } finally { setSubmitting(false); }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this complaint?')) return;
    await complaintAPI.deleteOne(id);
    setComplaints(complaints.filter(c => c.id !== id));
  }

  return (
    <Layout title="My Complaints">
      {success && <div className="alert alert-success">{success}</div>}
      {error   && <div className="alert alert-error">{error}</div>}

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
        <p style={{ color: '#718096' }}>{complaints.length} complaint(s) filed</p>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕ Cancel' : '+ New Complaint'}
        </button>
      </div>

      {showForm && (
        <div className="card">
          <div className="card-title">Raise a Complaint</div>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Title</label>
                <input value={form.title} required
                  onChange={e => setForm({ ...form, title: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                  {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea value={form.description} required
                onChange={e => setForm({ ...form, description: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Address / Location</label>
              <input value={form.address}
                onChange={e => setForm({ ...form, address: e.target.value })} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Attach Image (optional)</label>
                <input type="file" accept="image/*" onChange={e => setImage(e.target.files[0])} />
              </div>
            </div>
            <div className="form-group">
              <VoiceRecorder onRecorded={file => setAudio(file)} />
            </div>
            <button className="btn btn-primary" type="submit" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Complaint'}
            </button>
          </form>
        </div>
      )}

      {loading ? (
        <div className="loading"><div className="spinner" /></div>
      ) : complaints.length === 0 ? (
        <div className="empty-state">
          <div className="icon">📋</div>
          <p>No complaints yet. Click "New Complaint" to raise one.</p>
        </div>
      ) : (
        <div className="complaint-grid">
          {complaints.map(c => (
            <div key={c.id} className={`complaint-card ${c.status}`}>
              <div className="complaint-meta" style={{ marginBottom: 8 }}>
                <span className={`badge badge-${statusClass(c.status)}`}>{c.status}</span>
                <span className="badge" style={{ background: '#e2e8f0', color: '#4a5568' }}>{c.category}</span>
              </div>
              <h4>{c.title}</h4>
              <p>{c.description}</p>
              {c.address && <p>📍 {c.address}</p>}
              {c.imageUrl && <img src={c.imageUrl} alt="complaint" style={{ width: '100%', borderRadius: 6, marginTop: 8 }} />}
              {c.audioUrl && <audio src={c.audioUrl} controls style={{ width: '100%', marginTop: 8 }} />}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, fontSize: '0.8rem', color: '#a0aec0' }}>
                <span>{new Date(c.createdAt).toLocaleDateString()}</span>
                {c.status === 'PENDING' && (
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(c.id)}>Delete</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
}
