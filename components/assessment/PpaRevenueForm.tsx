import React from 'react';
import type { UseAssessmentReturn } from '../../hooks/useAssessment';
import {
    OFFTAKER_TYPE_OPTIONS,
    OFFTAKER_CREDIT_QUALITY_OPTIONS,
    TARIFF_CURRENCY_OPTIONS,
    TARIFF_INDEXATION_OPTIONS,
    OFFTAKE_STRUCTURE_OPTIONS,
    PAYMENT_SECURITY_OPTIONS,
    PAYMENT_HISTORY_OPTIONS,
    FX_RISK_OPTIONS,
} from '../../constants';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import { useTranslations } from '../../hooks/useTranslations';

interface PpaRevenueFormProps extends UseAssessmentReturn {
  onComplete: () => void;
}

const PpaRevenueForm: React.FC<PpaRevenueFormProps> = ({ ppaInputs, updatePpaInputs, prevStep, onComplete }) => {
  const { t } = useTranslations();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <h2 className="text-2xl font-semibold text-gray-800">{t('ppa.title')}</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Select label={t('ppa.offtakerType')} id="offtaker-type" value={ppaInputs.offtakerType} onChange={(e) => updatePpaInputs({ offtakerType: e.target.value as any })} options={OFFTAKER_TYPE_OPTIONS} required />
          <Select label={t('ppa.offtakerCredit')} id="offtaker-credit" value={ppaInputs.offtakerCreditQuality} onChange={(e) => updatePpaInputs({ offtakerCreditQuality: e.target.value as any })} options={OFFTAKER_CREDIT_QUALITY_OPTIONS} required />
          <Input label={t('ppa.ppaTenor')} id="ppa-tenor" type="number" value={ppaInputs.ppaTenor.toString()} onChange={(e) => updatePpaInputs({ ppaTenor: parseInt(e.target.value, 10) || 0 })} required />
          <Select label={t('ppa.tariffCurrency')} id="tariff-currency" value={ppaInputs.tariffCurrency} onChange={(e) => updatePpaInputs({ tariffCurrency: e.target.value as any })} options={TARIFF_CURRENCY_OPTIONS} required />
          <Select label={t('ppa.tariffIndexation')} id="tariff-indexation" value={ppaInputs.tariffIndexation} onChange={(e) => updatePpaInputs({ tariffIndexation: e.target.value as any })} options={TARIFF_INDEXATION_OPTIONS} required />
          <Select label={t('ppa.offtakeStructure')} id="offtake-structure" value={ppaInputs.offtakeStructure} onChange={(e) => updatePpaInputs({ offtakeStructure: e.target.value as any })} options={OFFTAKE_STRUCTURE_OPTIONS} required />
          <Select label={t('ppa.paymentSecurity')} id="payment-security" value={ppaInputs.paymentSecurity} onChange={(e) => updatePpaInputs({ paymentSecurity: e.target.value as any })} options={PAYMENT_SECURITY_OPTIONS} required />
          <Select label={t('ppa.paymentHistory')} id="payment-history" value={ppaInputs.paymentHistory} onChange={(e) => updatePpaInputs({ paymentHistory: e.target.value as any })} options={PAYMENT_HISTORY_OPTIONS} required />
          <div className="md:col-span-2">
            <Select label={t('ppa.countryFx')} id="country-fx" value={ppaInputs.countryFxRisk} onChange={(e) => updatePpaInputs({ countryFxRisk: e.target.value as any })} options={FX_RISK_OPTIONS} required />
          </div>
      </div>
      
      <div className="flex justify-between items-center pt-4">
        <Button variant="secondary" onClick={prevStep}>
          {t('common.back')}
        </Button>
        <Button type="submit">{t('ppa.calculate')}</Button>
      </div>
    </form>
  );
};

export default PpaRevenueForm;