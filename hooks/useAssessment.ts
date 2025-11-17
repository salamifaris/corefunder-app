
import { useState, useCallback } from 'react';
import type { Project, PpaInputs } from '../types';
import { Technology, ProjectStage, OfftakerType, OfftakerCreditQuality, TariffCurrency, TariffIndexation, OfftakeStructure, PaymentSecurity, PaymentHistory, FxRisk } from '../types';

const initialProjectState: Project = {
  name: '',
  country: '',
  technology: Technology.SOLAR_PV,
  capacity: 10,
  stage: ProjectStage.EARLY_STAGE,
  ppaFile: null,
  modelFile: null,
  email: '',
};

const initialPpaInputsState: PpaInputs = {
  offtakerType: OfftakerType.STATE_UTILITY,
  offtakerCreditQuality: OfftakerCreditQuality.ACCEPTABLE,
  ppaTenor: 20,
  tariffCurrency: TariffCurrency.HARD_CURRENCY,
  tariffIndexation: TariffIndexation.INDEXED,
  offtakeStructure: OfftakeStructure.FIRM_TOP,
  paymentSecurity: PaymentSecurity.LC,
  paymentHistory: PaymentHistory.NEW_OFFTAKER,
  countryFxRisk: FxRisk.MODERATE,
};


export const useAssessment = () => {
  const [step, setStep] = useState(1);
  const [project, setProject] = useState<Project>(initialProjectState);
  const [ppaInputs, setPpaInputs] = useState<PpaInputs>(initialPpaInputsState);

  const nextStep = useCallback(() => setStep(s => s + 1), []);
  const prevStep = useCallback(() => setStep(s => s - 1), []);

  const updateProject = useCallback((data: Partial<Project>) => {
    setProject(p => ({ ...p, ...data }));
  }, []);

  const updatePpaInputs = useCallback((data: Partial<PpaInputs>) => {
    setPpaInputs(p => ({ ...p, ...data }));
  }, []);

  const reset = useCallback(() => {
    setStep(1);
    // Preserve email across resets
    setProject(p => ({ ...initialProjectState, email: p.email }));
    setPpaInputs(initialPpaInputsState);
  }, []);

  return {
    step,
    nextStep,
    prevStep,
    project,
    updateProject,
    ppaInputs,
    updatePpaInputs,
    reset,
  };
};

export type UseAssessmentReturn = ReturnType<typeof useAssessment>;
