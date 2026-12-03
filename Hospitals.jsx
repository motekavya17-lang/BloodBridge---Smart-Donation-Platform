import React, { useState, useEffect } from 'react';
import './InfoPages.css';

const Hospitals = () => {
  // Static hospital data with random distances
  const staticHospitals = [
    { id: 1, name: 'Medicover Hospital', address: 'Alwal', city: 'Hyderabad', phone: '9866665435', distance: Math.random() * 15 + 0.5 },
    { id: 2, name: 'Surya Hospital', address: 'Ghatkesar', city: 'Hyderabad', phone: '7654321935', distance: Math.random() * 15 + 0.5 },
    { id: 3, name: 'CARE Hospital', address: 'Banjara Hills', city: 'Hyderabad', phone: '9362778242', distance: Math.random() * 15 + 0.5 },
    { id: 4, name: 'KIMS', address: 'Begumpet', city: 'Hyderabad', phone: '8843266535', distance: Math.random() * 15 + 0.5 },
    { id: 5, name: 'Ozone Hospital', address: 'ECIL', city: 'Hyderabad', phone: '7836519435', distance: Math.random() * 15 + 0.5 },
    { id: 6, name: 'RBM', address: 'Ambedkar Nagar', city: 'Hyderabad', phone: '9858219735', distance: Math.random() * 15 + 0.5 },
    { id: 7, name: 'Apollo Hospitals', address: 'Jubilee Hills', city: 'Hyderabad', phone: '9876543210', distance: Math.random() * 15 + 0.5 },
    { id: 8, name: 'Max Healthcare', address: 'Kondapur', city: 'Hyderabad', phone: '9988776655', distance: Math.random() * 15 + 0.5 },
  ];

  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [newHospital, setNewHospital] = useState({ name:'', address:'', city:'', phone:'' });
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    // Load static hospitals data
    setHospitals(staticHospitals);
    setLoading(false);
  }, []);

  const handleAddChange = e => setNewHospital({ ...newHospital, [e.target.name]: e.target.value });

  const handleAdd = async (e) => {
    e.preventDefault();
    setAdding(true);
    try {
      // Create new hospital object with static data
      const newHospitalData = {
        id: Math.max(...hospitals.map(h => h.id), 0) + 1,
        ...newHospital,
        distance: Math.random() * 15 + 0.5
      };
      setHospitals(prev => [...prev, newHospitalData]);
      setNewHospital({ name:'', address:'', city:'', phone:'' });
    } catch {
      alert('Failed to add hospital.');
    } finally {
      setAdding(false);
    }
  };

  const sortBySearchRelevance = (items, searchTerm, fields) => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) {
      return [...items].sort((a, b) => (a.distance || 0) - (b.distance || 0));
    }
    return [...items].sort((a, b) => {
      const score = item => fields.reduce((total, field) => {
        const value = (item[field] || '').toString().toLowerCase();
        if (value === query) return total + 100;
        if (value.startsWith(query)) return total + 10;
        if (value.includes(query)) return total + 1;
        return total;
      }, 0);
      const scoreResult = score(b) - score(a);
      return scoreResult !== 0 ? scoreResult : (a.distance || 0) - (b.distance || 0);
    });
  };

  const filtered = sortBySearchRelevance(
    hospitals.filter(h =>
      h.name?.toLowerCase().includes(search.toLowerCase()) ||
      h.city?.toLowerCase().includes(search.toLowerCase())
    ),
    search,
    ['name', 'city']
  );

  return (
    <div>
      <div className="page-hero">
        <h1>🏥 Nearby Hospitals</h1>
        <p>Find hospitals and blood banks near your location</p>
      </div>

      <div className="page-content">
        <div className="container">

          {/* Add Hospital Form */}
          <div className="section-add-form">
            <h2>➕ Add a Hospital / Blood Center</h2>
            <form onSubmit={handleAdd}>
              <div className="add-form-row">
                <div className="fg">
                  <label>Hospital Name</label>
                  <input name="name" placeholder="City Blood Center" value={newHospital.name} onChange={handleAddChange} required />
                </div>
                <div className="fg">
                  <label>Address</label>
                  <input name="address" placeholder="123 Main Street" value={newHospital.address} onChange={handleAddChange} />
                </div>
                <div className="fg">
                  <label>City</label>
                  <input name="city" placeholder="Mumbai" value={newHospital.city} onChange={handleAddChange} />
                </div>
                <div className="fg">
                  <label>Phone</label>
                  <input name="phone" placeholder="+91 XXXX XXXXXX" value={newHospital.phone} onChange={handleAddChange} />
                </div>
                <button type="submit" className="btn-add" disabled={adding}>
                  {adding ? 'Adding...' : 'Add'}
                </button>
              </div>
            </form>
          </div>

          {/* Search */}
          <div className="filter-row">
            <div className="form-group" style={{ flex:1 }}>
              <label>Search Hospitals</label>
              <input type="text" placeholder="Search by name or city..." value={search}
                onChange={e => setSearch(e.target.value)} />
            </div>
          </div>

          {loading ? (
            <div className="empty-state"><p>Loading hospitals...</p></div>
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              <div className="emoji">🏥</div>
              <p>No hospitals found. Add one above to get started!</p>
            </div>
          ) : (
            <div className="cards-grid">
              {filtered.map(h => (
                <div key={h.id} className="info-card">
                  <h3>{h.name}</h3>
                  {h.address && <p>📍 {h.address}</p>}
                  {h.city && <p>🏙️ {h.city}</p>}
                  {h.phone && <p>📞 {h.phone}</p>}
                  {h.distance != null && (
                    <p>📏 <strong>{typeof h.distance === 'number' ? h.distance.toFixed(1) : h.distance} km away</strong></p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Hospitals;
