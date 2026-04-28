import React, { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

const translations = {
  en: {
    appTitle: 'ArogyaSaathi AI',
    tagline: 'Your trusted companion for early symptom checking and next steps.',
    getStarted: 'Get Started',
    login: 'Login',
    symptomEntryTitle: 'How are you feeling today?',
    symptomEntryDesc: 'Describe your symptoms. Include duration and severity.',
    placeholder: 'e.g., I have had a headache and mild fever for 2 days...',
    analyze: 'Analyze Symptoms',
    disclaimer: 'This is not a medical diagnosis. For emergencies, contact local emergency services immediately.',
    triageResult: 'Triage Result',
    urgencyLevel: 'Urgency Level',
    nextSteps: 'Next Steps',
    findCare: 'Find Nearby Care',
    dashboard: 'Dashboard',
    history: 'History'
  },
  ta: {
    appTitle: 'ஆரோக்கியசாதி AI',
    tagline: 'ஆரம்பகால அறிகுறி சோதனை மற்றும் அடுத்த படிகளுக்கான உங்கள் நம்பகமான துணை.',
    getStarted: 'தொடங்கவும்',
    login: 'உள்நுழைக',
    symptomEntryTitle: 'இன்று நீங்கள் எப்படி உணர்கிறீர்கள்?',
    symptomEntryDesc: 'உங்கள் அறிகுறிகளை விவரிக்கவும். காலம் மற்றும் தீவிரத்தை சேர்க்கவும்.',
    placeholder: 'உதாரணமாக, எனக்கு 2 நாட்களாக தலைவலி மற்றும் லேசான காய்ச்சல் உள்ளது...',
    analyze: 'அறிகுறிகளை பகுப்பாய்வு செய்',
    disclaimer: 'இது மருத்துவ நோயறிதல் அல்ல. அவசரநிலைகளுக்கு, உடனடியாக உள்ளூர் அவசர சேவைகளை தொடர்பு கொள்ளவும்.',
    triageResult: 'பகுப்பாய்வு முடிவு',
    urgencyLevel: 'அவசர நிலை',
    nextSteps: 'அடுத்த படிகள்',
    findCare: 'அருகிலுள்ள கவனிப்பைத் தேடு',
    dashboard: 'கட்டுப்பாட்டு அறை',
    history: 'வரலாறு'
  }
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState('en');

  const toggleLang = () => {
    setLang(prev => prev === 'en' ? 'ta' : 'en');
  };

  const t = (key) => translations[lang][key] || key;

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
