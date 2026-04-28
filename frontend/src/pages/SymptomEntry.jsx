import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Loader2 } from 'lucide-react';
import Disclaimer from '../components/Disclaimer';

const SymptomEntry = () => {
  const { t, lang } = useLanguage();
  const navigate = useNavigate();
  const [symptoms, setSymptoms] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!symptoms.trim()) return;

    setLoading(true);
    try {
      const response = await fetch('http://localhost:3001/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ symptoms, language: lang === 'en' ? 'English' : 'Tamil' })
      });
      
      const data = await response.json();
      // Pass the response data to the TriageResult page via router state
      navigate('/result', { state: { result: data } });
    } catch (error) {
      console.error('Error analyzing symptoms:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container animate-fade-in" style={{ maxWidth: '700px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '0.5rem' }}>{t('symptomEntryTitle')}</h2>
      <p style={{ textAlign: 'center', marginBottom: '2rem' }}>{t('symptomEntryDesc')}</p>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <textarea
            className="input-field"
            rows={6}
            placeholder={t('placeholder')}
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            disabled={loading}
            style={{ resize: 'vertical', marginBottom: '1.5rem' }}
          />
          
          <Disclaimer />

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%', fontSize: '1.1rem' }}
            disabled={loading || !symptoms.trim()}
          >
            {loading ? <Loader2 className="animate-spin" /> : t('analyze')}
          </button>
        </form>
      </div>
    </div>
  );
};

// Simple inline CSS animation for the spinner
const style = document.createElement('style');
style.innerHTML = `
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  .animate-spin {
    animation: spin 1s linear infinite;
  }
`;
document.head.appendChild(style);

export default SymptomEntry;
