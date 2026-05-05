import React, { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import { adminAPI } from '../../api/endpoints';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminAPI.getAllUsers().then(r => setUsers(r.data)).finally(() => setLoading(false));
  }, []);

  async function toggle(id) {
    await adminAPI.toggleUser(id);
    setUsers(users.map(u => u.id === id ? { ...u, active: !u.active } : u));
  }

  return (
    <Layout title="Manage Users">
      {loading ? <div className="loading"><div className="spinner" /></div> : (
        <div className="card">
          <div className="card-title">{users.length} Registered Users</div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Joined</th><th>Action</th></tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id}>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>
                      <span className={`badge badge-${u.role === 'ROLE_ADMIN' ? 'admin' : 'user'}`}>
                        {u.role === 'ROLE_ADMIN' ? 'Admin' : 'User'}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${u.active ? 'badge-resolved' : 'badge-failed'}`}>
                        {u.active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td>
                      {u.role !== 'ROLE_ADMIN' && (
                        <button className={`btn btn-sm ${u.active ? 'btn-danger' : 'btn-success'}`}
                          onClick={() => toggle(u.id)}>
                          {u.active ? 'Deactivate' : 'Activate'}
                        </button>
                      )}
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
