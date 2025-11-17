import React from 'react';
import { useTranslations } from '../../hooks/useTranslations';

interface SelectOption {
    value: string;
    labelKey: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  id:string;
  options: SelectOption[];
}

const Select: React.FC<SelectProps> = ({ label, id, options, className = '', ...props }) => {
  const { t } = useTranslations();
  
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <select
        id={id}
        className={`w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm ${className}`}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {t(option.labelKey)}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Select;