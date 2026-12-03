import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../utils/apiClient';
import './BloodRequest.css';

const BLOOD_GROUPS = ['A+','A-','B+','B-','AB+','AB-','O+','O-'];

const BloodRequest = () => {
  const [patientForm, setPatientForm] = useState({
    name: '', age: '', gender: 'Male', bloodGroup: 'O+',
    hospital: '', mobile: '',
  });
  const [location, setLocation] = useState({ lat: 19.076, lon: 72.8777 });
  const [locationName, setLocationName] = useState('Getting location...');
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => {
          setLocation({ lat: pos.coords.latitude, lon: pos.coords.longitude });
          setLocationName(`${pos.coords.latitude.toFixed(3)}, ${pos.coords.longitude.toFixed(3)}`);
        },
        () => setLocationName('Mumbai (default)')
      );
    }
  }, []);

  const handleChange = e => setPatientForm({ ...patientForm, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess(''); setLoading(true);
    try {
      // Step 1: Register the patient
      const patientRes = await apiFetch('/api/patients', {
        method: 'POST',
        body: JSON.stringify({
          name: patientForm.name,
          age: parseInt(patientForm.age),
          gender: patientForm.gender,
          bloodGroup: patientForm.bloodGroup,
          hospital: patientForm.hospital,
          mobile: patientForm.mobile,
        }),
      });
      const patient = await patientRes.json();

      // Step 2: Broadcast request to all matching donors
      const params = new URLSearchParams({
        patientId: patient.id,
        bloodGroup: patientForm.bloodGroup,
      });
      const broadcastRes = await fetch(`/api/requests/broadcast?${params}`, { method: 'POST' });
      const broadcastData = await broadcastRes.json();

      setRequests(broadcastData);
      setSuccess(`✅ Request broadcasted to ${broadcastData.length} donor(s)!`);
    } catch {
      setError('Failed to send request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const res = await fetch(`/api/requests/update?id=${id}&status=${status}`, { method: 'PUT' });
      const updatedList = await res.json();
      setRequests(updatedList);
      return updatedList;
    } catch {
      alert('Failed to update status.');
      return null;
    }
  };

  const handleAccept = async (request) => {
    const updatedList = await updateStatus(request.id, 'ACCEPTED');
    if (updatedList) {
      navigate(`/chat?requestId=${request.id}&senderId=${request.patientId}&receiverId=${request.donorId}`);
    }
  };

  const getContact = async (requestId) => {
    try {
      const res = await fetch(`/api/requests/contact?requestId=${requestId}`);
      const contact = await res.text();
      alert(`Donor Contact: ${contact}`);
    } catch {
      alert('Could not retrieve contact. Request must be ACCEPTED.');
    }
  };

  // Blood group compatibility helper
  const getBloodGroupMatch = (donorBlood, requestedBlood) => {
    if (donorBlood === requestedBlood) return { type: 'exact', label: '✅ Perfect Match', score: 0 };
    
    // Define compatibility based on standard blood bank rules
    const compatibility = {
      'O+': { 'O+': 0, 'A+': 1, 'B+': 1, 'AB+': 1, 'O-': 1, 'A-': 2, 'B-': 2, 'AB-': 2 },
      'O-': { 'O-': 0, 'A-': 1, 'B-': 1, 'AB-': 1, 'O+': 2, 'A+': 2, 'B+': 2, 'AB+': 2 },
      'A+': { 'A+': 0, 'AB+': 1, 'O+': 2, 'A-': 2, 'AB-': 3, 'O-': 3, 'B+': 4, 'B-': 4 },
      'A-': { 'A-': 0, 'AB-': 1, 'O-': 2, 'A+': 3, 'AB+': 3, 'O+': 4, 'B-': 4, 'B+': 4 },
      'B+': { 'B+': 0, 'AB+': 1, 'O+': 2, 'B-': 2, 'AB-': 3, 'O-': 3, 'A+': 4, 'A-': 4 },
      'B-': { 'B-': 0, 'AB-': 1, 'O-': 2, 'B+': 3, 'AB+': 3, 'O+': 4, 'A-': 4, 'A+': 4 },
      'AB+': { 'AB+': 0, 'O+': 1, 'A+': 1, 'B+': 1, 'O-': 2, 'A-': 2, 'B-': 2, 'AB-': 2 },
      'AB-': { 'AB-': 0, 'O-': 1, 'A-': 1, 'B-': 1, 'AB+': 2, 'O+': 3, 'A+': 3, 'B+': 3 },
    };
    
    const score = compatibility[requestedBlood]?.[donorBlood] ?? 5;
    if (score === 1) return { type: 'compatible', label: '🔄 Compatible', score };
    if (score === 2) return { type: 'alternate', label: '⚠️ Alternate', score };
    return { type: 'other', label: '❓ Check', score };
  };

  // Organize requests by blood group match
  const organizeByBloodGroup = (reqs) => {
    const groupedByStatus = {
      accepted: [],
      pending: [],
      rejected: [],
    };
    
    reqs.forEach(req => {
      const status = req.status ? req.status.toLowerCase() : 'pending';
      if (groupedByStatus[status]) {
        groupedByStatus[status].push(req);
      }
    });
    
    // Sort each status group by blood group compatibility
    Object.keys(groupedByStatus).forEach(status => {
      groupedByStatus[status].sort((a, b) => {
        const matchA = getBloodGroupMatch(a.donorBloodGroup, patientForm.bloodGroup);
        const matchB = getBloodGroupMatch(b.donorBloodGroup, patientForm.bloodGroup);
        if (matchA.score !== matchB.score) return matchA.score - matchB.score;
        return (a.donorDistance || 0) - (b.donorDistance || 0);
      });
    });
    
    return groupedByStatus;
  };

  return (
    <div className="request-page">
      <div className="container">
        <h1>🚨 Blood Request</h1>
        <p className="page-subtitle">Register a patient and broadcast an emergency blood request to nearby donors.</p>
        <p style={{ fontSize:'0.85rem', color:'var(--text-muted)', marginBottom:'2rem' }}>📍 Location: {locationName}</p>

        <div className="request-layout">
          {/* Request Form */}
          <div className="card-box">
            <h2>Patient Details</h2>
            {error && <div className="msg-box msg-error">{error}</div>}
            {success && <div className="msg-box msg-success">{success}</div>}
            <form onSubmit={handleSubmit}>
              <label>Patient Name</label>
              <input type="text" name="name" placeholder="Full name" value={patientForm.name} onChange={handleChange} required />

              <label>Age</label>
              <input type="number" name="age" placeholder="Age" min="1" max="120" value={patientForm.age} onChange={handleChange} required />

              <label>Gender</label>
              <select name="gender" value={patientForm.gender} onChange={handleChange}>
                <option>Male</option><option>Female</option><option>Other</option>
              </select>

              <label>Blood Group Required</label>
              <select name="bloodGroup" value={patientForm.bloodGroup} onChange={handleChange}>
                {BLOOD_GROUPS.map(bg => <option key={bg}>{bg}</option>)}
              </select>

              <label>Hospital Name</label>
              <input type="text" name="hospital" placeholder="e.g., City Hospital" value={patientForm.hospital} onChange={handleChange} />

              <label>Contact Number</label>
              <input type="tel" name="mobile" placeholder="+91 XXXXX XXXXX" value={patientForm.mobile} onChange={handleChange} required />

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? 'Sending...' : '🚨 Broadcast Request to Nearby Donors'}
              </button>
            </form>
          </div>

          {/* Broadcast Results */}
          <div className="card-box">
            <h2>Broadcast Results</h2>
            {requests.length === 0 ? (
              <div style={{ textAlign:'center', padding:'3rem', color:'var(--text-muted)' }}>
                <p style={{ fontSize:'3rem' }}>📡</p>
                <p style={{ marginTop:'0.5rem' }}>Submit a request to broadcast to nearby donors.</p>
              </div>
            ) : (
              <div>
                {requests.map(r => {
                  const match = getBloodGroupMatch(r.donorBloodGroup, patientForm.bloodGroup);
                  const statusLower = r.status ? r.status.toLowerCase() : 'pending';
                  
                  return (
                    <div key={r.id} className={`result-item ${statusLower === 'accepted' ? 'accepted-item' : statusLower === 'rejected' ? 'rejected-item' : ''}`}>
                      <div style={{ maxWidth:'72%' }}>
                        <div style={{ display:'flex', alignItems:'center', gap:'0.5rem' }}>
                          <strong>{r.donorName}</strong>
                          <span style={{ 
                            fontSize:'0.75rem', 
                            padding:'2px 6px', 
                            borderRadius:'4px',
                            background: match.type === 'exact' ? '#d1fae5' : match.type === 'compatible' ? '#dbeafe' : '#fef3c7',
                            color: match.type === 'exact' ? '#065f46' : match.type === 'compatible' ? '#1e40af' : '#92400e'
                          }}>
                            {match.label}
                          </span>
                        </div>
                        <div style={{ marginTop:'0.5rem', fontSize:'0.9rem', color:'var(--text-muted)' }}>
                          <div>Blood Group: <strong>{r.donorBloodGroup}</strong> (Need: <strong>{patientForm.bloodGroup}</strong>)</div>
                          <div>{r.donorCity} · {r.donorGender}, {r.donorAge} yrs</div>
                          <div>{r.donorEmail}</div>
                          <div>Distance: {r.donorDistance?.toFixed ? r.donorDistance.toFixed(1) : r.donorDistance} km</div>
                        </div>
                      </div>
                      <div style={{ display:'flex', flexDirection:'column', gap:'6px', alignItems:'flex-end' }}>
                        <span className="badge-status" style={{ 
                          background: statusLower === 'accepted' ? '#10b981' : statusLower === 'rejected' ? '#ef4444' : '#f59e0b',
                          color: 'white',
                          padding: '4px 8px',
                          borderRadius: '4px',
                          fontSize: '0.75rem'
                        }}>
                          {r.status}
                        </span>
                        
                        {statusLower === 'accepted' && (
                          <div style={{ display:'flex', flexDirection:'column', gap:'6px', alignItems:'flex-end' }}>
                            <button onClick={() => getContact(r.id)}
                              style={{ background:'var(--primary)', color:'white', border:'none', borderRadius:'6px', padding:'6px 10px', cursor:'pointer', fontSize:'0.78rem' }}>
                              📞 Get Contact
                            </button>
                            <button onClick={() => navigate(`/chat?requestId=${r.id}&senderId=${r.patientId}&receiverId=${r.donorId}`)}
                              style={{ background:'#2563eb', color:'white', border:'none', borderRadius:'6px', padding:'6px 10px', cursor:'pointer', fontSize:'0.78rem' }}>
                              💬 Open Chat
                            </button>
                          </div>
                        )}
                        
                        {statusLower === 'pending' && (
                          <div style={{ display:'flex', gap:'4px' }}>
                            <button onClick={() => handleAccept(r)}
                              style={{ background:'#10b981', color:'white', border:'none', borderRadius:'6px', padding:'6px 10px', cursor:'pointer', fontSize:'0.78rem' }}>
                              Accept
                            </button>
                            <button onClick={() => updateStatus(r.id, 'REJECTED')}
                              style={{ background:'#ef4444', color:'white', border:'none', borderRadius:'6px', padding:'6px 10px', cursor:'pointer', fontSize:'0.78rem' }}>
                              Reject
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BloodRequest;
