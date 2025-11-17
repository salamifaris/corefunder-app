
import React from 'react';
import type { UseAssessmentReturn } from '../../hooks/useAssessment';
import type { ScoreResult } from '../../types';
import { calculateRevenueStabilityScore } from '../../services/scoringService';
import Stepper from './Stepper';
import ProjectInfoForm from './ProjectInfoForm';
import DocumentUploadForm from './DocumentUploadForm';
import PpaRevenueForm from './PpaRevenueForm';
import Card from '../ui/Card';

interface AssessmentWizardProps {
  assessment: UseAssessmentReturn;
  onComplete: (result: ScoreResult) => void;
}

const AssessmentWizard: React.FC<AssessmentWizardProps> = ({ assessment, onComplete }) => {
  const { step, project, ppaInputs } = assessment;
  
  const handleComplete = () => {
    const result = calculateRevenueStabilityScore(project, ppaInputs);
    onComplete(result);
  };

  const handleSkipPpa = () => {
    const result = calculateRevenueStabilityScore(project); // Call without PPA inputs
    onComplete(result);
  };

  const renderStep = () => {
     switch (step) {
        case 1: return <ProjectInfoForm {...assessment} />;
        case 2: return <DocumentUploadForm {...assessment} onSkipPpa={handleSkipPpa} />;
        case 3: return <PpaRevenueForm {...assessment} onComplete={handleComplete} />;
        default: return null;
     }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <div className="p-4 sm:p-6">
            <Stepper currentStep={step} />
        </div>
        <div className="p-4 sm:p-6 border-t border-gray-200">
            {renderStep()}
        </div>
      </Card>
    </div>
  );
};

export default AssessmentWizard;
