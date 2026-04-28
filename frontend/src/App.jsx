import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Header from './components/Header';
import Landing from './pages/Landing';
import Login from './pages/Login';
import SymptomEntry from './pages/SymptomEntry';
import TriageResult from './pages/TriageResult';
import NearbyCare from './pages/NearbyCare';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <LanguageProvider>
      <Router>
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/symptoms" element={<SymptomEntry />} />
            <Route path="/result" element={<TriageResult />} />
            <Route path="/care" element={<NearbyCare />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
      </Router>
    </LanguageProvider>
  );
}

export default App;
