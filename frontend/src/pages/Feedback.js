import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { feedbackAPI } from '../api/endpoints';

function StarRating({ value, onChange }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map(n => (
        <span key={n} className={`star ${n <= value ? 'filled' : ''}`}
          onClick={() => onChange && onChange(n)}>★</span>
      ))}
    </div>
  );
}

export default function Feedback() {
  const [form, setForm] = useState({ message: '', rating: 0 });
  const [feedbacks, setFeedbacks] = useState([]);
  const [avgRating, setAvgRating] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([feedbackAPI.getAll(), feedbackAPI.averageRating()])
      .then(([f, r]) => { setFeedbacks(f.data); setAvgRating(r.data.average); })
      .finally(() => setLoading(false));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (form.rating === 0) { setError('Please select a rating'); return; }
    setError(''); setSubmitting(true);
    try {
      const { data } = await feedbackAPI.submit(form);
      setFeedbacks([data, ...feedbacks]);
      setForm({ message: '', rating: 0 });
      setSuccess('Thank you for your feedback!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to submit');
    } finally { setSubmitting(false); }
  }

  return (
    <Layout title="Feedback">
      {success && <div className="alert alert-success">{success}</div>}
      {error   && <div className="alert alert-error">{error}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div className="card">
          <div className="card-title">Submit Feedback</div>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Your Rating</label>
              <StarRating value={form.rating} onChange={r => setForm({ ...form, rating: r })} />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea value={form.message} required
                onChange={e => setForm({ ...form, message: e.target.value })}
                placeholder="Share your experience..." />
            </div>
            <button className="btn btn-primary" type="submit" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Feedback'}
            </button>
          </form>
        </div>

        <div className="card">
          <div className="card-title">Overall Rating</div>
          {avgRating && (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <div style={{ fontSize: '3rem', fontWeight: 700, color: '#f6ad55' }}>
                {avgRating?.toFixed(1)}
              </div>
              <StarRating value={Math.round(avgRating)} />
              <p style={{ color: '#718096', marginTop: 8 }}>Based on {feedbacks.length} reviews</p>
            </div>
          )}
        </div>
      </div>

      <div className="card" style={{ marginTop: 20 }}>
        <div className="card-title">Recent Feedback</div>
        {loading ? <div className="loading"><div className="spinner" /></div>
          : feedbacks.length === 0 ? <p style={{ color: '#a0aec0' }}>No feedback yet.</p>
          : feedbacks.map(f => (
            <div key={f.id} style={{ padding: '12px 0', borderBottom: '1px solid #f0f4f8' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <strong style={{ fontSize: '0.875rem' }}>{f.userName}</strong>
                <StarRating value={f.rating} />
              </div>
              <p style={{ fontSize: '0.875rem', color: '#4a5568' }}>{f.message}</p>
              <p style={{ fontSize: '0.8rem', color: '#a0aec0', marginTop: 4 }}>
                {new Date(f.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))
        }
      </div>
    </Layout>
  );
}
