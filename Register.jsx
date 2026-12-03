import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiFetch } from '../utils/apiClient';
import './FormAuth.css';

const Register = () => {
  const [role, setRole] = useState('donor');
  const [form, setForm] = useState({
    name: '', email: '', password: '', mobile: '', bloodGroup: 'A+',
    city: '', age: '', gender: 'Male',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess(''); setLoading(true);
    try {
      // Register user account
      const userRes = await apiFetch('/api/users/register', {
        method: 'POST',
        body: JSON.stringify({ email: form.email, password: form.password }),
      });
      const userData = await userRes.text();
      if (!userRes.ok) { setError(userData || 'Registration failed.'); return; }

      // If donor, also register donor profile
      if (role === 'donor') {
        await apiFetch('/api/donors/adddonor', {
          method: 'POST',
          body: JSON.stringify({
            name: form.name, email: form.email, mobile: form.mobile,
            bloodGroup: form.bloodGroup, city: form.city,
            age: parseInt(form.age), gender: form.gender, available: true,
          }),
        });
      }

      setSuccess('Account created! Redirecting to login...');
      setTimeout(() => navigate('/login'), 1500);
    } catch {
      setError('Failed to connect to server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card" style={{ maxWidth: '560px' }}>
        <div className="auth-header">
          <h2>Create an Account</h2>
          <p>Join the BloodNet community and save lives.</p>
        </div>

        <div className="role-selector">
          <button className={`role-btn ${role === 'donor' ? 'active' : ''}`} onClick={() => setRole('donor')} type="button">🩸 Donor</button>
          <button className={`role-btn ${role === 'hospital' ? 'active' : ''}`} onClick={() => setRole('hospital')} type="button">🏥 Hospital / Patient</button>
        </div>

        {error && <div className="msg-error">{error}</div>}
        {success && <div className="msg-success">{success}</div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input type="text" name="name" className="form-input" placeholder="John Doe" value={form.name} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" name="email" className="form-input" placeholder="you@example.com" value={form.email} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" name="password" className="form-input" placeholder="••••••••" value={form.password} onChange={handleChange} required />
          </div>

          {role === 'donor' && (
            <>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Blood Type</label>
                  <select name="bloodGroup" className="form-input" value={form.bloodGroup} onChange={handleChange}>
                    {['A+','A-','B+','B-','AB+','AB-','O+','O-'].map(bg => <option key={bg}>{bg}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Gender</label>
                  <select name="gender" className="form-input" value={form.gender} onChange={handleChange}>
                    <option>Male</option><option>Female</option><option>Other</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input type="tel" name="mobile" className="form-input" placeholder="+91 XXXXX XXXXX" value={form.mobile} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Age</label>
                  <input type="number" name="age" className="form-input" placeholder="25" min="18" max="65" value={form.age} onChange={handleChange} required />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">City</label>
                <input type="text" name="city" className="form-input" placeholder="Mumbai" value={form.city} onChange={handleChange} required />
              </div>
            </>
          )}

          <button type="submit" className="btn btn-solid-red w-full mt-4" disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className="auth-footer">Already have an account? <Link to="/login">Log In</Link></p>
      </div>
    </div>
  );
};

export default Register;
