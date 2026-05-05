import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { paymentAPI } from '../api/endpoints';

const BILLS = [
  { type: 'ELECTRICITY', icon: '⚡', label: 'Electricity', amount: 850 },
  { type: 'WATER',       icon: '💧', label: 'Water',       amount: 320 },
  { type: 'TAX',         icon: '🏛️', label: 'Property Tax', amount: 1200 },
];

export default function Payments() {
  const [history, setHistory] = useState([]);
  const [selected, setSelected] = useState(null);
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    paymentAPI.getMine().then(r => setHistory(r.data)).finally(() => setLoading(false));
  }, []);

  function selectBill(bill) {
    setSelected(bill.type);
    setAmount(bill.amount.toString());
  }

  async function handlePay(e) {
    e.preventDefault();
    if (!selected) return;
    setError(''); setPaying(true);
    try {
      const { data } = await paymentAPI.pay({ billType: selected, amount: parseFloat(amount) });
      setHistory([data, ...history]);
      setSuccess(`Payment of ₹${amount} for ${selected} successful! TXN: ${data.transactionId}`);
      setSelected(null); setAmount('');
      setTimeout(() => setSuccess(''), 5000);
    } catch (err) {
      setError(err.response?.data?.error || 'Payment failed');
    } finally { setPaying(false); }
  }

  return (
    <Layout title="Bill Payments">
      {success && <div className="alert alert-success">{success}</div>}
      {error   && <div className="alert alert-error">{error}</div>}

      <div className="card">
        <div className="card-title">Select Bill Type</div>
        <div className="bill-options">
          {BILLS.map(b => (
            <div key={b.type} className={`bill-option ${selected === b.type ? 'selected' : ''}`}
              onClick={() => selectBill(b)}>
              <div className="icon">{b.icon}</div>
              <span>{b.label}</span>
              <div style={{ fontSize: '0.8rem', color: '#718096', marginTop: 4 }}>Due: ₹{b.amount}</div>
            </div>
          ))}
        </div>
        {selected && (
          <form onSubmit={handlePay}>
            <div className="form-group">
              <label>Amount (₹)</label>
              <input type="number" value={amount} min="1" required
                onChange={e => setAmount(e.target.value)} />
            </div>
            <button className="btn btn-success" type="submit" disabled={paying}>
              {paying ? 'Processing...' : `💳 Pay ₹${amount}`}
            </button>
          </form>
        )}
      </div>

      <div className="card">
        <div className="card-title">Payment History</div>
        {loading ? <div className="loading"><div className="spinner" /></div>
          : history.length === 0 ? <p style={{ color: '#a0aec0' }}>No payments yet.</p>
          : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>Bill Type</th><th>Amount</th><th>Status</th><th>Transaction ID</th><th>Date</th></tr>
                </thead>
                <tbody>
                  {history.map(p => (
                    <tr key={p.id}>
                      <td>{p.billType}</td>
                      <td>₹{p.amount}</td>
                      <td><span className={`badge badge-${p.status.toLowerCase()}`}>{p.status}</span></td>
                      <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>{p.transactionId}</td>
                      <td>{new Date(p.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
      </div>
    </Layout>
  );
}
