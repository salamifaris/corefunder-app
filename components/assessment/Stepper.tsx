
import React from 'react';

interface StepperProps {
  currentStep: number;
}

const steps = ['Project Info', 'Documents', 'PPA Details'];

const Stepper: React.FC<StepperProps> = ({ currentStep }) => {
  return (
    <nav aria-label="Progress">
      <ol role="list" className="flex items-center">
        {steps.map((step, stepIdx) => (
          <li key={step} className={`relative ${stepIdx !== steps.length - 1 ? 'pr-8 sm:pr-16' : ''}`}>
            {stepIdx < currentStep -1 ? ( // Completed
              <>
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="h-0.5 w-full bg-primary-600" />
                </div>
                <div className="relative flex h-8 w-8 items-center justify-center bg-primary-600 rounded-full hover:bg-primary-700">
                  <CheckIcon className="h-5 w-5 text-white" />
                </div>
              </>
            ) : stepIdx === currentStep - 1 ? ( // Current
              <>
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="h-0.5 w-full bg-gray-200" />
                </div>
                <div className="relative flex h-8 w-8 items-center justify-center bg-white border-2 border-primary-600 rounded-full">
                   <span className="h-2.5 w-2.5 bg-primary-600 rounded-full" />
                </div>
              </>
            ) : ( // Upcoming
              <>
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="h-0.5 w-full bg-gray-200" />
                </div>
                <div className="relative flex h-8 w-8 items-center justify-center bg-white border-2 border-gray-300 rounded-full" />
              </>
            )}
             <span className={`absolute mt-2 text-sm font-medium ${stepIdx <= currentStep - 1 ? 'text-primary-600' : 'text-gray-500'}`}>{step}</span>
          </li>
        ))}
      </ol>
    </nav>
  );
};

const CheckIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
);


export default Stepper;
