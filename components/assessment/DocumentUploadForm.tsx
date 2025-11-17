import React from 'react';
import type { UseAssessmentReturn } from '../../hooks/useAssessment';
import Button from '../ui/Button';
import FileInput from '../ui/FileInput';
import { useTranslations } from '../../hooks/useTranslations';

interface DocumentUploadFormProps extends UseAssessmentReturn {
    onSkipPpa: () => void;
}

const DocumentUploadForm: React.FC<DocumentUploadFormProps> = ({ project, updateProject, prevStep, nextStep, onSkipPpa }) => {
    const { t } = useTranslations();

    const handlePPAChange = (file: File | null) => {
        updateProject({ ppaFile: file });
    };

    const handleModelChange = (file: File | null) => {
        updateProject({ modelFile: file });
    };

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-800">{t('docs.title')}</h2>
            <p className="text-gray-600">{t('docs.subtitle')}</p>
            
            <FileInput 
                label={t('docs.ppaLabel')}
                id="ppa-file"
                file={project.ppaFile}
                onFileChange={handlePPAChange}
            />

            <FileInput
                label={t('docs.modelLabel')}
                id="model-file"
                file={project.modelFile}
                onFileChange={handleModelChange}
            />

            <div className="flex justify-between items-center pt-4 border-t mt-6">
                <Button variant="secondary" onClick={prevStep}>
                    {t('common.back')}
                </Button>
                <div className="flex items-center gap-4">
                    <Button variant="secondary" onClick={onSkipPpa}>
                        {t('docs.analyzeWithoutPpa')}
                    </Button>
                    <Button onClick={nextStep} disabled={!project.ppaFile}>
                        {t('common.nextPpa')}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default DocumentUploadForm;