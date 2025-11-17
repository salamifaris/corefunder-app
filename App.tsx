import React, { useState, useCallback } from 'react';
import { useAssessment } from './hooks/useAssessment';
import type { ScoreResult } from './types';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import WelcomeGate from './components/pages/WelcomeGate';
import LandingPage from './components/pages/LandingPage';
import AssessmentWizard from './components/assessment/AssessmentWizard';
import ResultsDashboard from './components/results/ResultsDashboard';
import Footer from './components/layout/Footer';

const App: React.FC = () => {
  const [appState, setAppState] = useState<'welcome' | 'landing' | 'assessment' | 'results'>('welcome');
  const [scoreResult, setScoreResult] = useState<ScoreResult | null>(null);

  const assessment = useAssessment();
  const { project } = assessment;

  const handleWelcomeStart = (email: string) => {
    assessment.updateProject({ email });
    setAppState('landing');
  };

  const handleStartAssessment = () => {
    assessment.reset(); // Resets everything but keeps the email
    setScoreResult(null);
    setAppState('assessment');
  };

  const handleAssessmentComplete = useCallback((result: ScoreResult) => {
    setScoreResult(result);
    setAppState('results');
  }, []);
  
  const handleNewAssessment = () => {
      // Don't reset email, just the assessment flow
      assessment.reset();
      setScoreResult(null);
      setAppState('assessment');
  }

  const renderContent = () => {
    switch (appState) {
      case 'assessment':
        return <AssessmentWizard assessment={assessment} onComplete={handleAssessmentComplete} />;
      case 'results':
        return scoreResult ? <ResultsDashboard result={scoreResult} project={assessment.project} /> : <div>Error: No results to display.</div>;
      case 'landing':
         return <LandingPage onStart={handleStartAssessment} />;
      case 'welcome':
      default:
        return <WelcomeGate onStart={handleWelcomeStart} />;
    }
  };

  const isWelcomeState = appState === 'welcome';

  return (
    <div className="flex h-screen bg-gray-100 text-gray-800">
      {!isWelcomeState && <Sidebar onNewAssessment={handleNewAssessment} />}
      <div className="flex-1 flex flex-col overflow-hidden">
        {!isWelcomeState && <Header project={project} appState={appState} />}
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-8">
          {renderContent()}
        </main>
        {!isWelcomeState && <Footer />}
      </div>
    </div>
  );
};

export default App;