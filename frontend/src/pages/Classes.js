import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchClasses, addClass, editClass, removeClass } from '../store/classesSlice';

const EMPTY_FORM = { name: '', description: '', trainer: '', schedule: '', capacity: 20, enrolled: 0, category: 'other', duration: 60 };

const CATEGORY_ICONS = { yoga: '🧘', cardio: '🏃', strength: '💪', pilates: '🤸', hiit: '🔥', boxing: '🥊', other: '⚡' };

export default function Classes() {
  const dispatch = useDispatch();
  const { list, loading } = useSelector(state => state.classes);
  const { user } = useSelector(state => state.auth);
  const isAdmin = user?.role === 'admin';

  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => { dispatch(fetchClasses()); }, [dispatch]);

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  const openAdd = () => { setEditing(null); setForm(EMPTY_FORM); setShowModal(true); };
  const openEdit = (c) => { setEditing(c._id); setForm(c); setShowModal(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editing) await dispatch(editClass({ id: editing, data: form }));
    else await dispatch(addClass(form));
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Jeni i sigurt që dëshironi të fshini këtë klasë?')) dispatch(removeClass(id));
  };

  return (
    <div>
      <div className="page-header">
        <h1>Klasat</h1>
        {isAdmin && <button className="btn btn-primary" onClick={openAdd}>+ Shto Klasë</button>}
      </div>

      {loading ? <p style={{ color: 'var(--text-muted)' }}>Duke ngarkuar...</p> : (
        list.length === 0 ? (
          <div className="empty-state"><div className="empty-icon">🏋️</div><p>Nuk ka klasa akoma</p></div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
            {list.map(c => (
              <div key={c._id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 28 }}>{CATEGORY_ICONS[c.category]}</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 16 }}>{c.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{c.category}</div>
                    </div>
                  </div>
                  {isAdmin && (
                    <div className="action-btns">
                      <button className="btn btn-secondary" style={{ padding: '5px 10px', fontSize: 12 }} onClick={() => openEdit(c)}>✏️</button>
                      <button className="btn btn-danger" style={{ padding: '5px 10px', fontSize: 12 }} onClick={() => handleDelete(c._id)}>🗑️</button>
                    </div>
                  )}
                </div>
                {c.description && <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 12 }}>{c.description}</p>}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 12 }}>
                  <div style={{ color: 'var(--text-muted)' }}>👤 Trajner</div>
                  <div style={{ fontWeight: 600 }}>{c.trainer}</div>
                  <div style={{ color: 'var(--text-muted)' }}>📅 Orari</div>
                  <div>{c.schedule}</div>
                  <div style={{ color: 'var(--text-muted)' }}>⏱️ Kohëzgjatja</div>
                  <div>{c.duration} min</div>
                  <div style={{ color: 'var(--text-muted)' }}>👥 Kapaciteti</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{ flex: 1, height: 4, background: 'var(--border)', borderRadius: 2 }}>
                      <div style={{ width: `${Math.min(100, (c.enrolled / c.capacity) * 100)}%`, height: '100%', background: 'var(--primary)', borderRadius: 2 }} />
                    </div>
                    <span>{c.enrolled}/{c.capacity}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>{editing ? 'Ndrysho Klasën' : 'Shto Klasë të Re'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Emri *</label>
                  <input name="name" value={form.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Kategoria</label>
                  <select name="category" value={form.category} onChange={handleChange}>
                    {['yoga','cardio','strength','pilates','hiit','boxing','other'].map(c => (
                      <option key={c} value={c}>{CATEGORY_ICONS[c]} {c}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Përshkrimi</label>
                <textarea name="description" value={form.description} onChange={handleChange} rows={2} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Trajneri *</label>
                  <input name="trainer" value={form.trainer} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Orari *</label>
                  <input name="schedule" value={form.schedule} onChange={handleChange} placeholder="Hënë 09:00-10:00" required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Kapaciteti</label>
                  <input name="capacity" type="number" value={form.capacity} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Kohëzgjatja (min)</label>
                  <input name="duration" type="number" value={form.duration} onChange={handleChange} />
                </div>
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
