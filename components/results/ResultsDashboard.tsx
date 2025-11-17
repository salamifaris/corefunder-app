import React from 'react';
import type { ScoreResult, Project, AnalysisItem } from '../../types';
import { ProjectStage } from '../../types';
import ScoreGauge from './ScoreGauge';
import ScoreBreakdown from './ScoreBreakdown';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { generatePdf } from '../../services/pdfService';
import { useTranslations } from '../../hooks/useTranslations';

interface ResultsDashboardProps {
  result: ScoreResult;
  project: Project;
}

const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ result, project }) => {
  const { t } = useTranslations();
  const { qualitativeRiskLevel, strengths, weaknesses, recommendations, informationCompletion } = result;

  const handleDownloadPdf = async () => {
    try {
        await generatePdf(result, project, t);
    } catch (error) {
        console.error("Failed to generate PDF:", error);
        alert("Sorry, there was an error generating the PDF.");
    }
  };

  const riskColorClasses = {
    Low: 'text-green-600 bg-green-100',
    Moderate: 'text-yellow-600 bg-yellow-100',
    High: 'text-red-600 bg-red-100',
  };

  const maxScore = project.stage === ProjectStage.EARLY_STAGE ? 50 : project.stage === ProjectStage.DEVELOPMENT_STAGE ? 80 : 100;
  
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">{t(`stageTitle.${project.stage}`)}</h1>
            <p className="text-gray-600 mt-1">{t('results.project')}: {project.name}</p>
          </div>
          <Button onClick={handleDownloadPdf} size="md">
            <DownloadIcon className="h-5 w-5 mr-2" />
            {t('results.downloadPdf')}
          </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 flex flex-col items-center justify-around p-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-700 mb-4 text-center">
                {t(project.stage === ProjectStage.EARLY_STAGE ? 'results.readinessScore' : 'results.revenueScore')}
            </h2>
            <ScoreGauge score={result.revenueStabilityScore} maxScore={maxScore} />
            <div className={`mt-4 px-3 py-1 rounded-full text-lg font-semibold text-center ${riskColorClasses[qualitativeRiskLevel]}`}>
                {t('results.riskLevel')}: {t(`riskLevel.${qualitativeRiskLevel}`)}
            </div>
          </div>
          <div className="w-full mt-6">
             <h3 className="text-lg font-semibold text-gray-700 text-center">{t('results.infoCompleteness')}</h3>
             <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                 <div className="bg-primary-600 h-2.5 rounded-full" style={{ width: `${informationCompletion}%` }}></div>
             </div>
             <p className="text-right text-sm text-gray-600 mt-1">{informationCompletion}%</p>
          </div>
        </Card>
        
        <Card className="lg:col-span-2 p-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">{t('results.scoreBreakdown')}</h2>
          <ScoreBreakdown subScores={result.subScores} />
        </Card>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnalysisCard title={t('results.strengths')} items={strengths} icon={<CheckCircleIcon className="h-8 w-8 text-green-500" />} />
        <AnalysisCard title={t('results.weaknesses')} items={weaknesses} icon={<ExclamationTriangleIcon className="h-8 w-8 text-red-500" />} />
      </div>

      <Card className="p-6">
        <div className="flex items-center mb-4">
            <LightBulbIcon className="h-8 w-8 text-primary-500 mr-3"/>
            <h2 className="text-xl font-semibold text-gray-700">{t(project.stage === ProjectStage.EARLY_STAGE ? 'results.recsTitleEarly' : 'results.recsTitleLate')}</h2>
        </div>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          {recommendations.map((item, index) => <li key={index}>{t(item.key, item.variables)}</li>)}
        </ul>
      </Card>

    </div>
  );
};

interface AnalysisCardProps {
    title: string;
    items: AnalysisItem[];
    icon: React.ReactNode;
}

const AnalysisCard: React.FC<AnalysisCardProps> = ({ title, items, icon }) => {
    const { t } = useTranslations();
    return (
        <Card className="p-6">
            <div className="flex items-center mb-4">
                {icon}
                <h2 className="text-xl font-semibold text-gray-700 ml-3">{title}</h2>
            </div>
            {items.length > 0 ? (
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                    {items.map((item, index) => <li key={index}>{t(item.key, item.variables)}</li>)}
                </ul>
            ) : (
                <p className="text-gray-500">{t('results.noneIdentified')}</p>
            )}
        </Card>
    );
};


// Icons
const DownloadIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
  </svg>
);

const CheckCircleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);

const ExclamationTriangleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
    </svg>
);

const LightBulbIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.311a7.5 7.5 0 0 1-7.5 0c.407.02.813.04 1.224.061a4.5 4.5 0 0 1 4.5 0c.41-.02.817-.04 1.225-.061Zm-3.75 0a4.5 4.5 0 0 0-4.5 0" />
    </svg>
);


export default ResultsDashboard;