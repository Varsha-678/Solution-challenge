import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, Phone, Star } from 'lucide-react';

const mockClinics = [
  { id: 1, name: 'City Central Hospital', type: 'Hospital', distance: '1.2 km', phone: '+91 98765 43210', rating: 4.5, open: true },
  { id: 2, name: 'Green Valley Clinic', type: 'Clinic', distance: '2.5 km', phone: '+91 98765 43211', rating: 4.2, open: true },
  { id: 3, name: 'Apollo Pharmacy', type: 'Pharmacy', distance: '0.8 km', phone: '+91 98765 43212', rating: 4.8, open: true },
];

const NearbyCare = () => {
  const { t } = useLanguage();

  return (
    <div className="container animate-fade-in">
      <h2 style={{ marginBottom: '2rem' }}>{t('findCare')}</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem', maxWidth: '800px', margin: '0 auto' }}>
        
        {/* Mock Map Image Representation */}
        <div style={{ height: '300px', backgroundColor: '#e2e8f0', borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', overflow: 'hidden' }}>
          <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
            <MapPin size={48} style={{ margin: '0 auto 1rem auto', opacity: 0.5 }} />
            <p>Interactive Map Mockup (Maps API Placeholder)</p>
          </div>
        </div>

        {mockClinics.map(clinic => (
          <div key={clinic.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <h3 style={{ margin: 0 }}>{clinic.name}</h3>
                <span style={{ fontSize: '0.8rem', padding: '0.2rem 0.5rem', backgroundColor: '#e0f2fe', color: 'var(--primary-hover)', borderRadius: '4px', fontWeight: 600 }}>
                  {clinic.type}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <MapPin size={16} /> {clinic.distance}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Star size={16} color="#f59e0b" /> {clinic.rating}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Phone size={16} /> {clinic.phone}
                </span>
              </div>
            </div>
            
            <button className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
              Directions
            </button>
          </div>
        ))}

      </div>
    </div>
  );
};

export default NearbyCare;
