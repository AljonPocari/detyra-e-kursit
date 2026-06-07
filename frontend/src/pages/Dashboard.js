import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMembers } from '../store/membersSlice';
import { fetchClasses } from '../store/classesSlice';
import { fetchEquipment } from '../store/equipmentSlice';

export default function Dashboard() {
  const dispatch = useDispatch();
  const { list: members } = useSelector(state => state.members);
  const { list: classes } = useSelector(state => state.classes);
  const { list: equipment } = useSelector(state => state.equipment);
  const { user } = useSelector(state => state.auth);

  useEffect(() => {
    dispatch(fetchMembers());
    dispatch(fetchClasses());
    dispatch(fetchEquipment());
  }, [dispatch]);

  const activeMembers = members.filter(m => m.status === 'active').length;
  const premiumMembers = members.filter(m => m.membershipType === 'premium').length;
  const needsRepair = equipment.filter(e => e.condition === 'needs repair').length;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p style={{ color: 'var(--text-muted)', marginTop: 4 }}>Mirë se erdhe, {user?.name} 👋</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{members.length}</div>
          <div className="stat-label">Gjithsej Anëtarë</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{activeMembers}</div>
          <div className="stat-label">Anëtarë Aktivë</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{premiumMembers}</div>
          <div className="stat-label">Premium</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{classes.length}</div>
          <div className="stat-label">Klasat</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{equipment.length}</div>
          <div className="stat-label">Pajisjet</div>
        </div>
        {needsRepair > 0 && (
          <div className="stat-card" style={{ borderColor: 'var(--danger)' }}>
            <div className="stat-value" style={{ color: 'var(--danger)' }}>{needsRepair}</div>
            <div className="stat-label">Kërkon Riparim</div>
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div className="card">
          <h2 style={{ fontSize: 22, marginBottom: 16 }}>Anëtarët e Fundit</h2>
          {members.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>Nuk ka anëtarë akoma</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {members.slice(0, 5).map(m => (
                <div key={m._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>{m.fullName}</span>
                  <span className={`badge badge-${m.status}`}>{m.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h2 style={{ fontSize: 22, marginBottom: 16 }}>Klasat Aktive</h2>
          {classes.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>Nuk ka klasa akoma</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {classes.slice(0, 5).map(c => (
                <div key={c._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 600 }}>{c.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{c.trainer} · {c.schedule}</div>
                  </div>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{c.enrolled}/{c.capacity}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
