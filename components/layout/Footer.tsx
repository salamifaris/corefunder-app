import React from 'react';
import { useTranslations } from '../../hooks/useTranslations';

const Footer: React.FC = () => {
    const { t } = useTranslations();
    
    return (
        <footer className="shrink-0 border-t border-gray-200 bg-white px-6 py-2 text-center text-xs text-gray-500">
            <p>&copy; {new Date().getFullYear()} CoreFunder. {t('pdf.footer')}</p>
        </footer>
    );
};

export default Footer;
