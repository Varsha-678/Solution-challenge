import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import UrgencyBadge from '../components/UrgencyBadge';
import { Clock, Plus } from 'lucide-react';

const mockHistory = [
  { id: 1, date: 'Oct 15, 2026', symptoms: 'Fever, cough', level: 'Visit clinic soon' },
  { id: 2, date: 'Sep 02, 2026', symptoms: 'Mild headache', level: 'Self-care' }
];

const mockDependents = [
  { id: 1, name: 'Suresh (Father)', age: 68 },
  { id: 2, name: 'Aarav (Son)', age: 8 }
];

const Dashboard = () => {
  const { t } = useLanguage();

  return (
    <div className="container animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ margin: 0 }}>{t('dashboard')}</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        
        {/* Caregiver Section */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3>Dependents</h3>
            <button className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
              <Plus size={16} /> Add New
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {mockDependents.map(dep => (
              <div key={dep.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem' }}>
                <div>
                  <h4 style={{ margin: 0 }}>{dep.name}</h4>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Age: {dep.age}</span>
                </div>
                <button className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
                  Manage
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* History Section */}
        <div>
          <h3 style={{ marginBottom: '1rem' }}>{t('history')}</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {mockHistory.map(record => (
              <div key={record.id} className="card" style={{ padding: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    <Clock size={14} /> {record.date}
                  </span>
                  <UrgencyBadge level={record.level} />
                </div>
                <p style={{ margin: 0, fontWeight: 500 }}>{record.symptoms}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
