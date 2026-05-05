import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { announcementAPI } from '../api/endpoints';

export default function Announcements() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    announcementAPI.getAll().then(r => setItems(r.data)).finally(() => setLoading(false));
  }, []);

  return (
    <Layout title="Announcements">
      {loading ? <div className="loading"><div className="spinner" /></div>
        : items.length === 0 ? (
          <div className="empty-state"><div className="icon">📢</div><p>No announcements yet.</p></div>
        ) : items.map(a => (
          <div key={a.id} className="announcement-item">
            <h4>{a.title}</h4>
            <p>{a.content}</p>
            <div className="meta">
              Posted by {a.adminName} · {new Date(a.createdAt).toLocaleDateString()}
            </div>
          </div>
        ))
      }
    </Layout>
  );
}
