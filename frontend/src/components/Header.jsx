import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { HeartPulse, Languages } from 'lucide-react';

const Header = () => {
  const { lang, toggleLang, t } = useLanguage();

  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo">
          <HeartPulse size={28} />
          <span>{t('appTitle')}</span>
        </Link>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button onClick={toggleLang} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
            <Languages size={18} />
            {lang === 'en' ? 'தமிழ்' : 'English'}
          </button>
          <Link to="/login" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
            {t('login')}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
