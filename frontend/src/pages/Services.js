import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { servicesAPI } from '../api/endpoints';

const CATEGORY_ICONS = { HOSPITAL: '🏥', POLICE: '👮', FIRE: '🚒', WATER: '💧', ELECTRICITY: '⚡' };
const CATEGORIES = ['ALL', 'HOSPITAL', 'POLICE', 'FIRE', 'WATER', 'ELECTRICITY'];

export default function Services() {
  const [services, setServices] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [activeTab, setActiveTab] = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    servicesAPI.getAll().then(r => {
      setServices(r.data);
      setFiltered(r.data);
    }).finally(() => setLoading(false));
  }, []);

  function filterByCategory(cat) {
    setActiveTab(cat);
    setFiltered(cat === 'ALL' ? services : services.filter(s => s.category === cat));
  }

  return (
    <Layout title="City Services">
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {CATEGORIES.map(cat => (
          <button key={cat}
            className={`btn btn-sm ${activeTab === cat ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => filterByCategory(cat)}>
            {CATEGORY_ICONS[cat] || '🏙️'} {cat}
          </button>
        ))}
      </div>

      {loading ? <div className="loading"><div className="spinner" /></div>
        : filtered.length === 0 ? <div className="empty-state"><div className="icon">🏙️</div><p>No services found.</p></div>
        : (
          <div className="services-grid">
            {filtered.map(s => (
              <div key={s.id} className="service-card">
                <div className="service-icon">{CATEGORY_ICONS[s.category] || '🏢'}</div>
                <h4>{s.name}</h4>
                <div className="phone">📞 {s.phone}</div>
                <p>📍 {s.address}</p>
                {s.description && <p style={{ marginTop: 6 }}>{s.description}</p>}
                <span className="badge" style={{ marginTop: 10, background: '#e2e8f0', color: '#4a5568' }}>
                  {s.category}
                </span>
              </div>
            ))}
          </div>
        )}
    </Layout>
  );
}
