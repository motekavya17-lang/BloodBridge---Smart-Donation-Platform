import React, { useState, useEffect } from 'react';
import { apiFetch } from '../utils/apiClient';
import './InfoPages.css';

const BLOOD_GROUPS = ['A+','A-','B+','B-','AB+','AB-','O+','O-'];

const BloodBank = () => {
  const [stock, setStock] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newEntry, setNewEntry] = useState({ bloodType:'A+', units:'', bankName:'', city:'' });
  const [adding, setAdding] = useState(false);
  const [search, setSearch] = useState('');

  const fetchStock = async () => {
    setLoading(true);
    try {
      const res = await apiFetch('/api/bloodbank');
      setStock(await res.json());
    } catch { setStock([]); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchStock(); }, []);

  const handleChange = e => setNewEntry({ ...newEntry, [e.target.name]: e.target.value });

  const handleAdd = async (e) => {
    e.preventDefault();
    setAdding(true);
    try {
      const payload = {
        ...newEntry,
        units: parseInt(newEntry.units, 10),
      };
      const res = await apiFetch('/api/bloodbank', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      setStock(prev => [data, ...prev]);
      setNewEntry({ bloodType:'A+', units:'', bankName:'', city:'' });
    } catch {
      alert('Failed to add stock.');
    } finally {
      setAdding(false);
    }
  };

  const getLevelBadge = (units) => {
    if (units >= 20) return { cls: 'badge-green', label: 'High Stock' };
    if (units >= 5)  return { cls: 'badge-yellow', label: 'Low Stock' };
    return { cls: 'badge-red', label: 'Critical' };
  };

  const sortBySearchRelevance = (items, searchTerm, fields) => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) {
      return [...items].sort((a, b) => (b.units || 0) - (a.units || 0));
    }
    return [...items].sort((a, b) => {
      const score = item => fields.reduce((total, field) => {
        const value = (item[field] || '').toString().toLowerCase();
        if (value === query) return total + 100;
        if (value.startsWith(query)) return total + 10;
        if (value.includes(query)) return total + 1;
        return total;
      }, 0);
      const scoreA = score(a);
      const scoreB = score(b);
      if (scoreA !== scoreB) return scoreB - scoreA;
      return (b.units || 0) - (a.units || 0);
    });
  };

  const filtered = sortBySearchRelevance(
    stock.filter(s => {
      const bloodLabel = (s.bloodType || s.bloodGroup || '').toLowerCase();
      return (
        s.bankName?.toLowerCase().includes(search.toLowerCase()) ||
        s.city?.toLowerCase().includes(search.toLowerCase()) ||
        bloodLabel.includes(search.toLowerCase())
      );
    }),
    search,
    ['bankName', 'city', 'bloodType', 'bloodGroup']
  );

  return (
    <div>
      <div className="page-hero">
        <h1>🏦 Blood Bank Stock</h1>
        <p>Check real-time blood availability and help manage stock levels</p>
      </div>

      <div className="page-content">
        <div className="container">

          {/* Add Stock Form */}
          <div className="section-add-form">
            <h2>➕ Add Blood Stock Entry</h2>
            <form onSubmit={handleAdd}>
              <div className="add-form-row">
                <div className="fg">
                  <label>Blood Group</label>
                  <select name="bloodType" value={newEntry.bloodType} onChange={handleChange}>
                    {BLOOD_GROUPS.map(bg => <option key={bg}>{bg}</option>)}
                  </select>
                </div>
                <div className="fg">
                  <label>Units Available</label>
                  <input type="number" name="units" placeholder="e.g. 15" min="0" value={newEntry.units} onChange={handleChange} required />
                </div>
                <div className="fg">
                  <label>Bank / Hospital Name</label>
                  <input name="bankName" placeholder="City Blood Center" value={newEntry.bankName} onChange={handleChange} required />
                </div>
                <div className="fg">
                  <label>City</label>
                  <input name="city" placeholder="Mumbai" value={newEntry.city} onChange={handleChange} />
                </div>
                <button type="submit" className="btn-add" disabled={adding}>
                  {adding ? 'Adding...' : 'Add Stock'}
                </button>
              </div>
            </form>
          </div>

          {/* Search */}
          <div className="filter-row">
            <div className="form-group" style={{ flex:1 }}>
              <label>Search Blood Bank</label>
              <input type="text" placeholder="Search by blood group, bank name, or city..."
                value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>

          {/* Stock Table */}
          {loading ? (
            <div className="empty-state"><p>Loading blood bank stock...</p></div>
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              <div className="emoji">🩸</div>
              <p>No stock entries found. Add one above!</p>
            </div>
          ) : (
            <div style={{ background:'white', borderRadius:'14px', overflow:'hidden', boxShadow:'0 4px 16px rgba(0,0,0,0.07)' }}>
              <table className="stock-table">
                <thead>
                  <tr>
                    <th>Blood Group</th>
                    <th>Bank / Hospital</th>
                    <th>City</th>
                    <th>Units Available</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(s => {
                    const badge = getLevelBadge(s.units);
                    return (
                      <tr key={s.id}>
                        <td>
                          <span style={{ display:'inline-flex', alignItems:'center', justifyContent:'center', minWidth:'52px', background:'var(--primary)', color:'white', padding:'6px 12px', borderRadius:'20px', fontWeight:700, gap:'6px' }}>
                            <span style={{ width:'10px', height:'10px', borderRadius:'50%', background:'#c82333', display:'inline-block' }} />
                            {s.bloodType || s.bloodGroup || '—'}
                          </span>
                        </td>
                        <td><strong>{s.bankName || '—'}</strong></td>
                        <td>{s.city || '—'}</td>
                        <td><strong>{s.units}</strong> units</td>
                        <td><span className={`card-badge ${badge.cls}`}>{badge.label}</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BloodBank;
