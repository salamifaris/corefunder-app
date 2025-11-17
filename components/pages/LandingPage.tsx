
import React from 'react';
import Button from '../ui/Button';

interface LandingPageProps {
  onStart: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  return (
    <div className="h-full flex items-center justify-center text-center">
      <div className="max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
          Is your project ready for financing?
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-600">
          CoreFunder helps you assess your project’s revenue stability before you talk to lenders.
        </p>
        <div className="mt-8">
          <Button onClick={onStart} size="lg">
            Start Assessment
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
