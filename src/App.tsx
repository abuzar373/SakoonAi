import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { WelcomePage } from './components/WelcomePage';
import { TherapistInterface } from './components/TherapistInterface';
import { MoodTracker } from './components/MoodTracker';
import { PsychoEducation } from './components/PsychoEducation';
export function App() {
  const [currentPage, setCurrentPage] = useState('welcome');
  const [selectedLanguage, setSelectedLanguage] = useState('english');
  const renderPage = () => {
    switch (currentPage) {
      case 'welcome':
        return <WelcomePage onStart={() => setCurrentPage('therapist')} onLanguageChange={setSelectedLanguage} />;
      case 'therapist':
        return <TherapistInterface language={selectedLanguage} onNavigate={setCurrentPage} />;
      case 'mood':
        return <MoodTracker onBack={() => setCurrentPage('therapist')} language={selectedLanguage} />;
      case 'education':
        return <PsychoEducation onBack={() => setCurrentPage('therapist')} language={selectedLanguage} />;
      default:
        return <WelcomePage onStart={() => setCurrentPage('therapist')} onLanguageChange={setSelectedLanguage} />;
    }
  };
  return <Layout>{renderPage()}</Layout>;
}