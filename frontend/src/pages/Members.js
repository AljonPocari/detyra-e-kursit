import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMembers, addMember, editMember, removeMember } from '../store/membersSlice';

const EMPTY_FORM = { fullName: '', email: '', phone: '', age: '', membershipType: 'basic', membershipEnd: '', status: 'active', notes: '' };

export default function Members() {
  const dispatch = useDispatch();
  const { list, loading } = useSelector(state => state.members);
  const { user } = useSelector(state => state.auth);
  const isAdmin = user?.role === 'admin';

  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => { dispatch(fetchMembers()); }, [dispatch]);

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const openAdd = () => { setEditing(null); setForm(EMPTY_FORM); setShowModal(true); };
  const openEdit = (m) => { setEditing(m._id); setForm({ ...m, age: m.age || '', membershipEnd: m.membershipEnd ? m.membershipEnd.substring(0, 10) : '' }); setShowModal(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editing) {
      await dispatch(editMember({ id: editing, data: form }));
    } else {
      await dispatch(addMember(form));
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Jeni i sigurt që dëshironi të fshini këtë anëtar?')) {
      dispatch(removeMember(id));
    }
  };

  const filtered = list.filter(m => {
    const matchSearch = m.fullName.toLowerCase().includes(search.toLowerCase()) || m.email.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter ? m.status === statusFilter : true;
    return matchSearch && matchStatus;
  });

  return (
    <div>
      <div className="page-header">
        <h1>Anëtarët</h1>
        {isAdmin && <button className="btn btn-primary" onClick={openAdd}>+ Shto Anëtar</button>}
      </div>

      <div className="filter-bar">
        <div className="search-bar" style={{ flex: 1 }}>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Kërko anëtar..." />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="">Të gjitha statuset</option>
          <option value="active">Aktiv</option>
          <option value="inactive">Joaktiv</option>
          <option value="suspended">Pezulluar</option>
        </select>
      </div>

      {loading ? <p style={{ color: 'var(--text-muted)' }}>Duke ngarkuar...</p> : (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          {filtered.length === 0 ? (
            <div className="empty-state"><div className="empty-icon">👥</div><p>Nuk u gjetën anëtarë</p></div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Emri</th><th>Email</th><th>Telefon</th><th>Anëtarësia</th><th>Statusi</th>
                  {isAdmin && <th>Veprime</th>}
                </tr>
              </thead>
              <tbody>
                {filtered.map(m => (
                  <tr key={m._id}>
                    <td style={{ fontWeight: 600 }}>{m.fullName}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{m.email}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{m.phone || '—'}</td>
                    <td><span className={`badge badge-${m.membershipType}`}>{m.membershipType}</span></td>
                    <td><span className={`badge badge-${m.status}`}>{m.status}</span></td>
                    {isAdmin && (
                      <td>
                        <div className="action-btns">
                          <button className="btn btn-secondary" onClick={() => openEdit(m)}>Ndrysho</button>
                          <button className="btn btn-danger" onClick={() => handleDelete(m._id)}>Fshi</button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>{editing ? 'Ndrysho Anëtarin' : 'Shto Anëtar të Ri'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Emri i plotë *</label>
                  <input name="fullName" value={form.fullName} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Mosha</label>
                  <input name="age" type="number" value={form.age} onChange={handleChange} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Email *</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Telefon</label>
                  <input name="phone" value={form.phone} onChange={handleChange} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Lloji i Anëtarësisë</label>
                  <select name="membershipType" value={form.membershipType} onChange={handleChange}>
                    <option value="basic">Basic</option>
                    <option value="standard">Standard</option>
                    <option value="premium">Premium</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Statusi</label>
                  <select name="status" value={form.status} onChange={handleChange}>
                    <option value="active">Aktiv</option>
                    <option value="inactive">Joaktiv</option>
                    <option value="suspended">Pezulluar</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Fundi i Anëtarësisë</label>
                <input name="membershipEnd" type="date" value={form.membershipEnd} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Shënime</label>
                <textarea name="notes" value={form.notes} onChange={handleChange} rows={3} />
              </div>
              <div className="action-btns" style={{ justifyContent: 'flex-end', marginTop: 8 }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Anulo</button>
                <button type="submit" className="btn btn-primary">{editing ? 'Ruaj' : 'Shto'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
