import React from 'react';
import type { Project } from '../../types';
import { useTranslations } from '../../hooks/useTranslations';
import LanguageSwitcher from '../ui/LanguageSwitcher';

interface HeaderProps {
    project: Project;
    appState: 'landing' | 'assessment' | 'results';
}

const Header: React.FC<HeaderProps> = ({ project, appState }) => {
    const { t } = useTranslations();

    const getTitle = () => {
        if (appState === 'assessment') {
            return t(`stageTitle.${project.stage}`);
        }
        if (appState === 'results') return t('header.results');
        return t('header.welcome');
    }

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center">
        <h2 className="text-lg font-semibold text-gray-800">{getTitle()}</h2>
      </div>
      <div className="flex items-center gap-4">
        <LanguageSwitcher />
        <span className="text-sm text-gray-500 hidden sm:block">{project.email}</span>
        <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-sm font-bold text-gray-600">
            {project.email?.charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  );
};

export default Header;