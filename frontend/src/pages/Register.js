import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser, clearError } from '../store/authSlice';
import './Auth.css';

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, token } = useSelector(state => state.auth);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'admin' });

  useEffect(() => { if (token) navigate('/'); }, [token, navigate]);
  useEffect(() => () => dispatch(clearError()), [dispatch]);

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    dispatch(registerUser(form));
  };

  return (
    <div className="auth-page">
      <div className="auth-brand">
        <div className="auth-logo">⚡</div>
        <h1>IRONTRACK</h1>
        <p>Sistemi i Menaxhimit të Palestrës</p>
      </div>
      <div className="auth-card">
        <h2>Regjistrohu</h2>
        <p className="auth-subtitle">Krijo llogari të re</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Emri i plotë</label>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Emri Mbiemri" required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="email@gym.com" required />
          </div>
          <div className="form-group">
            <label>Fjalëkalimi</label>
            <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="min. 6 karaktere" required minLength={6} />
          </div>
          <div className="form-group">
            <label>Roli</label>
            <select name="role" value={form.role} onChange={handleChange}>
              <option value="admin">Admin</option>
              <option value="trainer">Trajner</option>
              <option value="member">Anëtar</option>
            </select>
          </div>

          {error && <div className="error-msg">{error}</div>}

          <button type="submit" className="btn btn-primary auth-btn" disabled={loading}>
            {loading ? 'Duke u regjistruar...' : 'Regjistrohu'}
          </button>
        </form>

        <p className="auth-link">
          Ke llogari? <Link to="/login">Kyçu</Link>
        </p>
      </div>
    </div>
  );
}
