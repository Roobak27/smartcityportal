import React, { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import { servicesAPI, adminAPI } from '../../api/endpoints';

export default function AdminServices() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({ name: '', category: 'HOSPITAL', phone: '', address: '', description: '' });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    servicesAPI.getAll().then(r => setServices(r.data)).finally(() => setLoading(false));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const { data } = await adminAPI.createService({ ...form, available: true });
      setServices([...services, data]);
      setForm({ name: '', category: 'HOSPITAL', phone: '', address: '', description: '' });
    } finally { setSubmitting(false); }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this service?')) return;
    await adminAPI.deleteService(id);
    setServices(services.filter(s => s.id !== id));
  }

  return (
    <Layout title="City Services">
      <div className="card">
        <div className="card-title">Add New Service</div>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Name</label>
              <input value={form.name} required onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Category</label>
              <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                {['HOSPITAL', 'POLICE', 'FIRE', 'WATER', 'ELECTRICITY'].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Phone</label>
              <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Address</label>
              <input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
            </div>
          </div>
          <div className="form-group">
            <label>Description</label>
            <input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          </div>
          <button className="btn btn-primary" type="submit" disabled={submitting}>
            {submitting ? 'Adding...' : '+ Add Service'}
          </button>
        </form>
      </div>

      {loading ? <div className="loading"><div className="spinner" /></div> : (
        <div className="card">
          <div className="card-title">{services.length} Services</div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Name</th><th>Category</th><th>Phone</th><th>Address</th><th>Action</th></tr>
              </thead>
              <tbody>
                {services.map(s => (
                  <tr key={s.id}>
                    <td>{s.name}</td>
                    <td>{s.category}</td>
                    <td>{s.phone}</td>
                    <td>{s.address}</td>
                    <td>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(s.id)}>Delete</button>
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
