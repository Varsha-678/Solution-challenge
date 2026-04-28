import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Disclaimer = () => {
  const { t } = useLanguage();

  return (
    <div style={{
      backgroundColor: '#fef2f2',
      borderLeft: '4px solid var(--urgency-high)',
      padding: '1rem',
      borderRadius: 'var(--radius-sm)',
      display: 'flex',
      gap: '0.75rem',
      alignItems: 'flex-start',
      marginBottom: '1.5rem'
    }}>
      <AlertTriangle color="var(--urgency-high)" size={24} style={{ flexShrink: 0 }} />
      <p style={{ margin: 0, color: '#991b1b', fontSize: '0.9rem', fontWeight: 500 }}>
        {t('disclaimer')}
      </p>
    </div>
  );
};

export default Disclaimer;
