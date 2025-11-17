import React from 'react';
import { useTranslations } from '../../hooks/useTranslations';

interface SidebarProps {
    onNewAssessment: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onNewAssessment }) => {
  const { t } = useTranslations();

  return (
    <div className="w-16 md:w-64 bg-white border-r border-gray-200 flex-col shrink-0 hidden sm:flex">
      <div className="h-16 flex items-center justify-center md:justify-start md:px-6 border-b border-gray-200">
        <span className="text-xl font-bold text-primary-700">CF</span>
        <span className="hidden md:block text-xl font-bold text-primary-700 ml-2">CoreFunder</span>
      </div>
      <nav className="flex-1 p-2 md:p-4">
        <ul>
          <li>
            <button
              onClick={onNewAssessment}
              className="w-full flex items-center p-2 md:p-3 text-gray-700 bg-primary-100 rounded-lg font-semibold hover:bg-primary-200 transition-colors"
            >
              <PlusIcon className="h-6 w-6 text-primary-600" />
              <span className="hidden md:block ml-3">{t('sidebar.newAssessment')}</span>
            </button>
          </li>
          <li className="mt-2 opacity-50 cursor-not-allowed">
            <a href="#" className="w-full flex items-center p-2 md:p-3 text-gray-500 rounded-lg">
              <HistoryIcon className="h-6 w-6" />
              <span className="hidden md:block ml-3">{t('sidebar.recentProjects')}</span>
            </a>
          </li>
          <li className="mt-2 opacity-50 cursor-not-allowed">
            <a href="#" className="w-full flex items-center p-2 md:p-3 text-gray-500 rounded-lg">
              <InfoIcon className="h-6 w-6" />
              <span className="hidden md:block ml-3">{t('sidebar.about')}</span>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
};

// SVG Icons
const PlusIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 9a.75.75 0 0 0-1.5 0v2.25H9a.75.75 0 0 0 0 1.5h2.25V15a.75.75 0 0 0 1.5 0v-2.25H15a.75.75 0 0 0 0-1.5h-2.25V9Z" clipRule="evenodd" />
  </svg>
);

const HistoryIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);

const InfoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
    </svg>
);

export default Sidebar;