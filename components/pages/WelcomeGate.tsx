import React, { useState } from 'react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { useTranslations } from '../../hooks/useTranslations';
import LanguageSwitcher from '../ui/LanguageSwitcher';

interface WelcomeGateProps {
  onStart: (email: string) => void;
}

const WelcomeGate: React.FC<WelcomeGateProps> = ({ onStart }) => {
  const [email, setEmail] = useState('');
  const { t } = useTranslations();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      onStart(email);
    }
  };

  return (
    <div className="w-full h-full flex bg-white">
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-12">
            <div className="w-full max-w-md">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-2xl font-bold text-primary-700">CoreFunder</h1>
                    <LanguageSwitcher />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 leading-tight">
                    {t('welcome.title')}
                </h2>
                <p className="mt-4 text-gray-600">
                    {t('welcome.subtitle')}
                </p>
                <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                <Input
                    id="email-capture"
                    label={t('welcome.emailLabel')}
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="you@company.com"
                />
                <Button type="submit" size="lg" className="w-full">
                    {t('welcome.cta')}
                </Button>
                </form>
                <p className="mt-4 text-xs text-gray-500 text-center">
                    {t('welcome.audience')}
                </p>
            </div>
        </div>
        <div className="hidden lg:block w-1/2 bg-gray-100 p-8">
            <div 
                className="w-full h-full bg-cover bg-center rounded-2xl"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1558495033-60a501c8a379?q=80&w=2574&auto=format&fit=crop')" }}
            ></div>
        </div>
    </div>
  );
};

export default WelcomeGate;