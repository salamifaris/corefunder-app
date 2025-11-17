import React from 'react';
import type { UseAssessmentReturn } from '../../hooks/useAssessment';
import { TECHNOLOGY_OPTIONS, PROJECT_STAGE_OPTIONS } from '../../constants';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import { useTranslations } from '../../hooks/useTranslations';

const ProjectInfoForm: React.FC<UseAssessmentReturn> = ({ project, updateProject, nextStep }) => {
  const { t } = useTranslations();
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    nextStep();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-800">{t('projectInfo.title')}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label={t('projectInfo.name')}
          id="project-name"
          value={project.name}
          onChange={(e) => updateProject({ name: e.target.value })}
          required
        />
        <Input
          label={t('projectInfo.country')}
          id="country"
          value={project.country}
          onChange={(e) => updateProject({ country: e.target.value })}
          required
        />
        <Select
          label={t('projectInfo.technology')}
          id="technology"
          value={project.technology}
          onChange={(e) => updateProject({ technology: e.target.value as any })}
          options={TECHNOLOGY_OPTIONS}
          required
        />
        <Input
          label={t('projectInfo.capacity')}
          id="capacity"
          type="number"
          value={project.capacity.toString()}
          onChange={(e) => updateProject({ capacity: parseInt(e.target.value, 10) || 0 })}
          required
        />
        <div className="md:col-span-2">
            <Select
            label={t('projectInfo.stage')}
            id="stage"
            value={project.stage}
            onChange={(e) => updateProject({ stage: e.target.value as any })}
            options={PROJECT_STAGE_OPTIONS}
            required
            />
        </div>
      </div>
      <div className="flex justify-end pt-4">
        <Button type="submit">{t('common.nextDocs')}</Button>
      </div>
    </form>
  );
};

export default ProjectInfoForm;