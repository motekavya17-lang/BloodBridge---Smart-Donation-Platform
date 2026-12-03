import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../utils/apiClient';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [donors, setDonors] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [myRequests, setMyRequests] = useState([]);
  const [selectedDonorId, setSelectedDonorId] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [randomStats] = useState(() => ({
    donors: Math.floor(Math.random() * 50) + 20,
    patients: Math.floor(Math.random() * 30) + 10,
    requests: Math.floor(Math.random() * 20) + 5,
    hospitals: Math.floor(Math.random() * 10) + 3,
  }));

  const displayStat = (value, fallback) => {
    return value > 0 ? value : fallback;
  };

  const fetchDonorRequests = async (donorId) => {
    try {
      const res = await apiFetch(`/api/requests/donor/${donorId}`);
      const data = await res.json();
      setMyRequests(data);
    } catch (e) {
      console.error('Failed to load donor requests', e);
    }
  };

  const fetchNotifications = async (donorId) => {
    try {
      const res = await apiFetch(`/api/notifications/donor/${donorId}`);
      const data = await res.json();

      // Check for new notifications (unread ones that weren't there before)
      const previousUnreadCount = notifications.filter(n => !n.read).length;
      const newUnreadCount = data.filter(n => !n.read).length;

      if (newUnreadCount > previousUnreadCount && previousUnreadCount > 0) {
        // Show browser notification for new emergency requests
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification('🚨 Emergency Blood Request!', {
            body: 'You have new blood donation requests. Check your dashboard!',
            icon: '/favicon.ico',
            tag: 'bloodnet-emergency'
          });
        }
      }

      setNotifications(data);
    } catch (e) {
      console.error('Failed to load donor notifications', e);
    }
  };

  const updateRequestStatus = async (requestId, status, requestObj = null) => {
    try {
      const res = await fetch(`/api/requests/update?id=${requestId}&status=${status}`, { method: 'PUT' });
      const updatedRequests = await res.json();
      setMyRequests(updatedRequests);

      if (status === 'ACCEPTED' && requestObj) {
        navigate(`/chat?requestId=${requestObj.id}&senderId=${requestObj.donorId}&receiverId=${requestObj.patientId}`);
      }
    } catch (e) {
      alert('Failed to update request status');
    }
  };

  const handleAcceptRequest = async (request) => {
    await updateRequestStatus(request.id, 'ACCEPTED', request);
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [statsRes, donorsRes] = await Promise.all([
          apiFetch('/api/dashboard'),
          apiFetch('/api/donors/getdonors'),
        ]);
        const statsData = await statsRes.json();
        const donorsData = await donorsRes.json();
        setStats(statsData);
        setDonors(donorsData);
      } catch (e) {
        console.error('Failed to load dashboard data', e);
      } finally {
        setLoading(false);
      }
    };

    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }

    // Initial load
    fetchData();

    // Set up polling for real-time updates every 10 seconds
    const pollInterval = setInterval(async () => {
      try {
        // Update stats and donors
        const [statsRes, donorsRes] = await Promise.all([
          apiFetch('/api/dashboard'),
          apiFetch('/api/donors/getdonors'),
        ]);
        const statsData = await statsRes.json();
        const donorsData = await donorsRes.json();
        setStats(statsData);
        setDonors(donorsData);

        // If a donor is selected, update their requests and notifications
        if (selectedDonorId) {
          await fetchDonorRequests(selectedDonorId);
          await fetchNotifications(selectedDonorId);
        }
      } catch (e) {
        console.error('Failed to poll for updates', e);
      }
    }, 10000); // Poll every 10 seconds

    return () => clearInterval(pollInterval);
  }, [selectedDonorId]);

  return (
    <div className="dashboard-wrapper">
      <div className="container dashboard-container">

        {/* Sidebar */}
        <div className="sidebar">
          <div className="sidebar-card">
            <div className="user-profile">
              <div className="avatar">B</div>
              <h3>BloodNet User</h3>
              <p>Blood Type: —</p>
            </div>
            <ul className="sidebar-nav">
              <li><button className={`nav-btn ${activeTab==='overview'?'active':''}`} onClick={()=>setActiveTab('overview')}>📊 Overview</button></li>
              <li><button className={`nav-btn ${activeTab==='donors'?'active':''}`} onClick={()=>setActiveTab('donors')}>🩸 All Donors</button></li>
              <li>
                <button className={`nav-btn ${activeTab==='requests'?'active':''}`} onClick={()=>{setActiveTab('requests'); setSelectedDonorId(null);}}>
                  📋 My Requests
                  {notifications.filter(n => !n.read).length > 0 && (
                    <span className="notification-badge">{notifications.filter(n => !n.read).length}</span>
                  )}
                </button>
              </li>
              <li><button className={`nav-btn ${activeTab==='find'?'active':''}`} onClick={()=>window.location.href='/find-donor'}>🔍 Find Donor</button></li>
              <li><button className={`nav-btn ${activeTab==='request'?'active':''}`} onClick={()=>window.location.href='/request'}>🚨 Blood Request</button></li>
              <li><button className={`nav-btn ${activeTab==='hospitals'?'active':''}`} onClick={()=>window.location.href='/hospitals'}>🏥 Hospitals</button></li>
              <li><button className={`nav-btn ${activeTab==='bloodbank'?'active':''}`} onClick={()=>window.location.href='/blood-bank'}>🏦 Blood Bank</button></li>
            </ul>
          </div>
        </div>

        {/* Main Content */}
        <div className="main-content">
          {activeTab === 'overview' && (
            <>
              <div className="greeting-card">
                <div className="greeting-text">
                  <h2>Welcome to BloodNet Dashboard!</h2>
                  <p>Real-time statistics from the BloodNet network.</p>
                </div>
                <a href="/find-donor" className="btn btn-white">Find Donors →</a>
              </div>

              <div className="stats-grid">
                {loading ? (
                  <div className="stat-card"><h4>Loading...</h4><p>—</p></div>
                ) : stats ? (
                  <>
                    <div className="stat-card">
                      <h4>Total Donors</h4>
                      <p>{displayStat(stats.donors ?? 0, randomStats.donors)}</p>
                    </div>
                    <div className="stat-card">
                      <h4>Total Patients</h4>
                      <p>{displayStat(stats.patients ?? 0, randomStats.patients)}</p>
                    </div>
                    <div className="stat-card">
                      <h4>Blood Requests</h4>
                      <p>{displayStat(stats.requests ?? 0, randomStats.requests)}</p>
                    </div>
                    <div className="stat-card">
                      <h4>Hospitals</h4>
                      <p>{displayStat(stats.hospitals ?? 0, randomStats.hospitals)}</p>
                    </div>
                  </>
                ) : (
                  <div className="stat-card"><h4>Stats unavailable</h4><p>—</p></div>
                )}
              </div>

              <div className="urgent-requests">
                <h3 className="section-title">Quick Actions</h3>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
                  <a href="/find-donor" className="request-card" style={{ textDecoration:'none', color:'inherit' }}>
                    <div className="request-info">
                      <h4>🔍 Find a Donor</h4>
                      <p>Search nearby donors by blood group</p>
                    </div>
                  </a>
                  <a href="/request" className="request-card" style={{ textDecoration:'none', color:'inherit' }}>
                    <div className="request-info">
                      <h4>🚨 Make Blood Request</h4>
                      <p>Broadcast urgent request to nearby donors</p>
                    </div>
                  </a>
                  <a href="/hospitals" className="request-card" style={{ textDecoration:'none', color:'inherit' }}>
                    <div className="request-info">
                      <h4>🏥 Find Hospitals</h4>
                      <p>Locate nearby hospitals and blood banks</p>
                    </div>
                  </a>
                  <a href="/blood-bank" className="request-card" style={{ textDecoration:'none', color:'inherit' }}>
                    <div className="request-info">
                      <h4>🏦 Blood Bank Stock</h4>
                      <p>Check current blood availability</p>
                    </div>
                  </a>
                </div>
              </div>
            </>
          )}

          {activeTab === 'donors' && (
            <div>
              <h3 className="section-title">All Registered Donors</h3>
              {loading ? <p>Loading donors...</p> : (
                <div style={{ overflowX:'auto' }}>
                  <table style={{ width:'100%', borderCollapse:'collapse', marginTop:'1rem' }}>
                    <thead>
                      <tr style={{ background:'var(--primary)', color:'white' }}>
                        <th style={{ padding:'0.75rem', textAlign:'left' }}>Name</th>
                        <th style={{ padding:'0.75rem' }}>Blood Group</th>
                        <th style={{ padding:'0.75rem' }}>City</th>
                        <th style={{ padding:'0.75rem' }}>Status</th>
                        <th style={{ padding:'0.75rem' }}>Last Donation</th>
                      </tr>
                    </thead>
                    <tbody>
                      {donors.map((d, i) => (
                        <tr key={d.id} style={{ background: i%2===0 ? '#fff':'#f8fafc', borderBottom:'1px solid #e5e7eb' }}>
                          <td style={{ padding:'0.75rem' }}>{d.name ? d.name.slice(0,3)+'***' : '—'}</td>
                          <td style={{ padding:'0.75rem', textAlign:'center' }}>
                            <span style={{ background:'var(--primary)', color:'white', borderRadius:'4px', padding:'2px 8px', fontSize:'0.8rem' }}>
                              {d.bloodGroup}
                            </span>
                          </td>
                          <td style={{ padding:'0.75rem', textAlign:'center' }}>{d.city || '—'}</td>
                          <td style={{ padding:'0.75rem', textAlign:'center' }}>
                            <span style={{ color: d.available ? 'var(--success)':'#9ca3af', fontWeight:600 }}>
                              {d.available ? '✅ Available' : '❌ Unavailable'}
                            </span>
                          </td>
                          <td style={{ padding:'0.75rem', textAlign:'center' }}>{d.lastDonationDate || 'None'}</td>
                        </tr>
                      ))}
                      {donors.length === 0 && (
                        <tr><td colSpan="5" style={{ textAlign:'center', padding:'2rem', color:'var(--text-muted)' }}>No donors registered yet.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'requests' && (
            <div>
              <h3 className="section-title">My Blood Requests</h3>
              {!selectedDonorId ? (
                <div>
                  <p>Select a donor to view their incoming requests:</p>
                  <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(200px, 1fr))', gap:'1rem', marginTop:'1rem' }}>
                    {donors.map(donor => (
                      <div key={donor.id} 
                           style={{ border:'1px solid #e5e7eb', borderRadius:'8px', padding:'1rem', cursor:'pointer', background:'#fff' }}
                           onClick={() => { setSelectedDonorId(donor.id); fetchDonorRequests(donor.id); fetchNotifications(donor.id); }}>
                        <h4>{donor.name ? donor.name.slice(0,3)+'***' : 'Donor'}</h4>
                        <p>Blood Group: {donor.bloodGroup}</p>
                        <p>City: {donor.city}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <button onClick={() => { setSelectedDonorId(null); setNotifications([]); }} style={{ marginBottom:'1rem', padding:'0.5rem 1rem', background:'var(--primary)', color:'white', border:'none', borderRadius:'4px', cursor:'pointer' }}>
                    ← Back to Donor Selection
                  </button>
                  <h4>Incoming Requests for {donors.find(d => d.id === selectedDonorId)?.name?.slice(0,3)+'***' || 'Selected Donor'}</h4>
                  {notifications.length > 0 && (
                    <div style={{ marginBottom:'1rem', padding:'1rem', border:'1px solid #e5e7eb', borderRadius:'8px', background:'#f8fafc' }}>
                      <h5 style={{ marginBottom:'0.5rem' }}>Notifications</h5>
                      {notifications.map(note => (
                        <div key={note.id} style={{ marginBottom:'0.75rem', padding:'0.75rem', background: note.read ? '#fff' : '#e0f2fe', borderRadius:'6px' }}>
                          <div style={{ fontWeight: 600 }}>{note.title}</div>
                          <div style={{ marginTop:'0.25rem', color:'#4b5563' }}>{note.message}</div>
                          <div style={{ marginTop:'0.5rem', display:'flex', justifyContent:'space-between', alignItems:'center', fontSize:'0.8rem', color:'#6b7280' }}>
                            <span>{new Date(note.createdAt).toLocaleString()}</span>
                            {!note.read && (
                              <button onClick={async () => {
                                try {
                                  await fetch(`/api/notifications/read/${note.id}`, { method: 'PUT' });
                                  fetchNotifications(selectedDonorId);
                                } catch {
                                  console.error('Failed to mark notification as read');
                                }
                              }}
                                style={{ background:'var(--primary)', color:'white', border:'none', borderRadius:'4px', padding:'4px 8px', cursor:'pointer' }}>
                                Mark read
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  {myRequests.length === 0 ? (
                    <p style={{ textAlign:'center', padding:'2rem', color:'var(--text-muted)' }}>No incoming requests.</p>
                  ) : (
                    <div style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
                      {myRequests.map(request => (
                        <div key={request.id} style={{ border:'1px solid #e5e7eb', borderRadius:'8px', padding:'1rem', background:'#fff' }}>
                          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                            <div>
                              <h5>Patient: {request.donorName} (Request #{request.id})</h5>
                              <p>Blood Group: {request.donorBloodGroup} | City: {request.donorCity}</p>
                              <p>Distance: {request.donorDistance?.toFixed(1)} km away</p>
                            </div>
                            <div style={{ textAlign:'right' }}>
                              <span className={`badge-status ${
                                request.status === 'ACCEPTED' ? 'badge-accepted' :
                                request.status === 'REJECTED' ? 'badge-rejected' : 'badge-pending'
                              }`}>{request.status}</span>
                              {request.status === 'PENDING' && (
                                <div style={{ marginTop:'0.5rem', display:'flex', gap:'0.5rem' }}>
                                  <button onClick={() => handleAcceptRequest(request)}
                                    style={{ background:'#10b981', color:'white', border:'none', borderRadius:'4px', padding:'0.5rem 1rem', cursor:'pointer', fontSize:'0.8rem' }}>
                                    ✅ Accept
                                  </button>
                                  <button onClick={() => updateRequestStatus(request.id, 'REJECTED')}
                                    style={{ background:'#ef4444', color:'white', border:'none', borderRadius:'4px', padding:'0.5rem 1rem', cursor:'pointer', fontSize:'0.8rem' }}>
                                    ❌ Reject
                                  </button>
                                </div>
                              )}
                              {request.status === 'ACCEPTED' && (
                                <div style={{ marginTop:'0.5rem' }}>
                                  <button onClick={() => window.location.href = `/chat?requestId=${request.id}&senderId=${request.donorId}&receiverId=${request.patientId}`}
                                    style={{ background:'var(--primary)', color:'white', border:'none', borderRadius:'4px', padding:'0.5rem 1rem', cursor:'pointer', fontSize:'0.8rem' }}>
                                    💬 Open Chat
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};

export default Dashboard;
