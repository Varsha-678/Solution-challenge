import React from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import UrgencyBadge from '../components/UrgencyBadge';
import Disclaimer from '../components/Disclaimer';
import { AlertCircle, Calendar, Thermometer, User, ArrowRight } from 'lucide-react';

const TriageResult = () => {
  const { t } = useLanguage();
  const location = useLocation();
  const result = location.state?.result;

  if (!result) {
    return <Navigate to="/symptoms" replace />;
  }

  const hasRedFlags = result.red_flags && result.red_flags.length > 0;

  return (
    <div className="container animate-fade-in" style={{ maxWidth: '800px' }}>
      <h2 style={{ marginBottom: '2rem', textAlign: 'center' }}>{t('triageResult')}</h2>

      <Disclaimer />

      {hasRedFlags && (
        <div style={{ backgroundColor: '#fef2f2', padding: '1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '2rem', border: '1px solid var(--urgency-high)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--urgency-high)', marginBottom: '1rem' }}>
            <AlertCircle size={24} />
            <h3 style={{ margin: 0 }}>Emergency Warning Signs Detected</h3>
          </div>
          <ul style={{ paddingLeft: '1.5rem', color: '#991b1b', fontWeight: 500, margin: 0 }}>
            {result.red_flags.map((flag, index) => (
              <li key={index}>{flag}</li>
            ))}
          </ul>
          <p style={{ marginTop: '1rem', marginBottom: 0, fontWeight: 600, color: '#991b1b' }}>
            Please contact local emergency services immediately or go to the nearest emergency room.
          </p>
        </div>
      )}

      <div className="card" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h3 style={{ margin: 0, color: 'var(--primary)' }}>Analysis Summary</h3>
          </div>
          <div>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginRight: '0.5rem' }}>{t('urgencyLevel')}:</span>
            <UrgencyBadge level={result.triage_level} />
          </div>
        </div>

        <p style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '2rem', padding: '1rem', backgroundColor: 'var(--bg-light)', borderRadius: 'var(--radius-sm)' }}>
          {result.friendly_explanation}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <Thermometer color="var(--text-muted)" />
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Symptoms</div>
              <div style={{ fontWeight: 500 }}>{result.symptoms.join(', ')}</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <Calendar color="var(--text-muted)" />
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Duration</div>
              <div style={{ fontWeight: 500 }}>{result.duration}</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <User color="var(--text-muted)" />
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Age Group</div>
              <div style={{ fontWeight: 500 }}>{result.age_group}</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/symptoms" className="btn btn-secondary">Back to Symptoms</Link>
        <Link to="/care" className="btn btn-primary">
          {t('findCare')} <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
};

export default TriageResult;
