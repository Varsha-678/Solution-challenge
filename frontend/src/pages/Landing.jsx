import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Activity, ShieldCheck, MapPin } from 'lucide-react';

const Landing = () => {
  const { t } = useLanguage();

  return (
    <div className="container animate-fade-in">
      <div style={{ textAlign: 'center', maxWidth: '800px', margin: '4rem auto' }}>
        <div style={{ display: 'inline-flex', padding: '0.5rem 1rem', backgroundColor: '#e0f2fe', color: 'var(--primary-hover)', borderRadius: '999px', marginBottom: '1.5rem', fontWeight: 600, fontSize: '0.9rem' }}>
          SDG 3 - Good Health and Well-being
        </div>
        <h1 style={{ fontSize: '3.5rem', color: 'var(--primary-hover)', letterSpacing: '-0.02em' }}>
          {t('appTitle')}
        </h1>
        <p style={{ fontSize: '1.25rem', marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem auto' }}>
          {t('tagline')}
        </p>
        <Link to="/symptoms" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
          {t('getStarted')}
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '4rem' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <Activity size={40} color="var(--primary)" style={{ margin: '0 auto 1rem auto' }} />
          <h3>AI Symptom Check</h3>
          <p>Describe how you feel, and our AI will summarize and suggest next steps.</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <ShieldCheck size={40} color="var(--secondary)" style={{ margin: '0 auto 1rem auto' }} />
          <h3>Safe & Private</h3>
          <p>Your data is securely stored. We prioritize your privacy and safety above all.</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <MapPin size={40} color="var(--urgency-med)" style={{ margin: '0 auto 1rem auto' }} />
          <h3>Find Nearby Care</h3>
          <p>Easily locate the nearest clinics, hospitals, and pharmacies in your area.</p>
        </div>
      </div>
    </div>
  );
};

export default Landing;
