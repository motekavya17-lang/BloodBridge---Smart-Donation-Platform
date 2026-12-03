import React, { useState, useEffect } from 'react';
import './FindDonor.css';

const BLOOD_GROUPS = ['All','A+','A-','B+','B-','AB+','AB-','O+','O-'];

const FindDonor = () => {
  const [bloodGroup, setBloodGroup] = useState('All');
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  const searchDonors = async () => {
    setLoading(true);
    setError('');
    setSearched(true);

    try {
      const endpoint = bloodGroup === 'All'
        ? '/api/donors/getdonors'
        : `/api/donors/nearby?${new URLSearchParams({ bloodGroup })}`;
      const res = await fetch(endpoint);
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      setDonors(data);
    } catch (error) {
      console.error('API Error:', error);
      setError('Failed to fetch donors. Make sure the backend is running on localhost:8080');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="find-donor-wrapper">
      <section className="find-donor-hero">
        <h1 className="hero-title">Find Blood Donors</h1>
        <p className="hero-subtitle">
          Connect with verified blood donors. Search by blood group to find matching donors.
        </p>
      </section>

      <div className="container find-donor-content">
        <div className="filter-card">
          <div className="filter-grid">
            <div className="form-group">
              <label className="form-label">Blood Type Needed</label>
              <select className="form-control" value={bloodGroup} onChange={e => setBloodGroup(e.target.value)}>
                {BLOOD_GROUPS.map(bg => <option key={bg}>{bg}</option>)}
              </select>
            </div>

            <div className="form-group flex-bottom">
              <button className="btn btn-solid-red search-btn" onClick={searchDonors} disabled={loading}>
                <span className="icon">🔍</span> {loading ? 'Searching...' : 'Search Donors'}
              </button>
            </div>
          </div>

          <div className="quick-filters">
            {BLOOD_GROUPS.map(bg => (
              <button key={bg}
                className={`quick-filter-btn ${bloodGroup === bg ? 'active' : ''}`}
                onClick={() => setBloodGroup(bg)}
              >{bg}</button>
            ))}
          </div>
        </div>

        {error && <div style={{ textAlign:'center', color:'var(--primary)', padding:'1rem', fontWeight:600 }}>{error}</div>}

        {searched && (
          <div className="results-header">
            <div className="results-title-area">
              <h2>Available Donors</h2>
              <p>{loading ? 'Searching...' : `Found ${donors.length} donor(s) with ${bloodGroup} blood group`}</p>
            </div>
          </div>
        )}

        {searched && !loading && donors.length === 0 && !error && (
          <div style={{ textAlign:'center', padding:'3rem', color:'var(--text-muted)' }}>
            <p style={{ fontSize:'3rem' }}>🔍</p>
            <h3 style={{ marginTop:'1rem' }}>No donors found</h3>
            <p>Try selecting a different blood group.</p>
          </div>
        )}

        {donors.length > 0 && (
          <div className="donor-grid">
            {donors.map((donor) => (
              <div key={donor.id} className="donor-card">
                <div className="donor-card-header">
                  <div>
                    <h3>{donor.name}</h3>
                    <p className="blood-type">{donor.bloodGroup}</p>
                  </div>
                  <span className={`status-badge ${donor.available ? 'badge-green' : 'badge-gray'}`}>
                    {donor.available ? 'Available' : 'Unavailable'}
                  </span>
                </div>
                <div className="donor-card-body">
                  <p>📍 {donor.city || '—'}</p>
                  <p>✉️ Email: {donor.email || 'Not shared'}</p>
                  <p>📱 Mobile: {donor.mobile || 'Not shared'}</p>
                  <p>👤 Age: {donor.age || '—'} • {donor.gender || '—'}</p>
                  <p>📅 Last donation: {donor.lastDonationDate || 'No record'}</p>
                </div>
                <div className="donor-card-footer">
                  <a href="/request" className="btn btn-solid-red connect-btn">🚨 Request Blood</a>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="emergency-container">
          <div className="emergency-box">
            <h2>Emergency Blood Request?</h2>
            <p>If you have an urgent blood requirement, our system will broadcast to all donors with matching blood group.</p>
            <a href="/request" className="btn btn-solid-red emergency-btn">🚨 Send Emergency Request</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FindDonor;
