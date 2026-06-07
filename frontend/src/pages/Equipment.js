import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchEquipment, addEquipment, editEquipment, removeEquipment } from '../store/equipmentSlice';

const EMPTY_FORM = { name: '', category: 'other', quantity: 1, condition: 'good', purchaseDate: '', lastMaintenance: '', notes: '' };

const CONDITION_COLORS = { excellent: 'var(--success)', good: 'var(--primary)', fair: 'var(--warning)', 'needs repair': 'var(--danger)' };

export default function Equipment() {
  const dispatch = useDispatch();
  const { list, loading } = useSelector(state => state.equipment);
  const { user } = useSelector(state => state.auth);
  const isAdmin = user?.role === 'admin';

  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => { dispatch(fetchEquipment()); }, [dispatch]);

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  const openAdd = () => { setEditing(null); setForm(EMPTY_FORM); setShowModal(true); };
  const openEdit = (item) => {
    setEditing(item._id);
    setForm({ ...item, purchaseDate: item.purchaseDate ? item.purchaseDate.substring(0,10) : '', lastMaintenance: item.lastMaintenance ? item.lastMaintenance.substring(0,10) : '' });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editing) await dispatch(editEquipment({ id: editing, data: form }));
    else await dispatch(addEquipment(form));
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Jeni i sigurt që dëshironi të fshini këtë pajisje?')) dispatch(removeEquipment(id));
  };

  return (
    <div>
      <div className="page-header">
        <h1>Pajisjet</h1>
        {isAdmin && <button className="btn btn-primary" onClick={openAdd}>+ Shto Pajisje</button>}
      </div>

      {loading ? <p style={{ color: 'var(--text-muted)' }}>Duke ngarkuar...</p> : (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          {list.length === 0 ? (
            <div className="empty-state"><div className="empty-icon">🔧</div><p>Nuk ka pajisje akoma</p></div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Emri</th><th>Kategoria</th><th>Sasia</th><th>Gjendja</th><th>Mirëmbajtja e fundit</th>
                  {isAdmin && <th>Veprime</th>}
                </tr>
              </thead>
              <tbody>
                {list.map(item => (
                  <tr key={item._id}>
                    <td style={{ fontWeight: 600 }}>{item.name}</td>
                    <td style={{ color: 'var(--text-muted)', textTransform: 'capitalize' }}>{item.category}</td>
                    <td>{item.quantity}</td>
                    <td>
                      <span style={{ color: CONDITION_COLORS[item.condition], fontWeight: 600, fontSize: 12 }}>
                        ● {item.condition}
                      </span>
                    </td>
                    <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>
                      {item.lastMaintenance ? new Date(item.lastMaintenance).toLocaleDateString('sq-AL') : '—'}
                    </td>
                    {isAdmin && (
                      <td>
                        <div className="action-btns">
                          <button className="btn btn-secondary" onClick={() => openEdit(item)}>Ndrysho</button>
                          <button className="btn btn-danger" onClick={() => handleDelete(item._id)}>Fshi</button>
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
            <h2>{editing ? 'Ndrysho Pajisjen' : 'Shto Pajisje të Re'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Emri *</label>
                  <input name="name" value={form.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Kategoria</label>
                  <select name="category" value={form.category} onChange={handleChange}>
                    {['cardio','strength','flexibility','free weights','other'].map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Sasia</label>
                  <input name="quantity" type="number" min="1" value={form.quantity} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Gjendja</label>
                  <select name="condition" value={form.condition} onChange={handleChange}>
                    <option value="excellent">Excellent</option>
                    <option value="good">Good</option>
                    <option value="fair">Fair</option>
                    <option value="needs repair">Needs Repair</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Data e blerjes</label>
                  <input name="purchaseDate" type="date" value={form.purchaseDate} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Mirëmbajtja e fundit</label>
                  <input name="lastMaintenance" type="date" value={form.lastMaintenance} onChange={handleChange} />
                </div>
              </div>
              <div className="form-group">
                <label>Shënime</label>
                <textarea name="notes" value={form.notes} onChange={handleChange} rows={2} />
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
