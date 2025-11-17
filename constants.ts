import { 
    Technology, 
    ProjectStage, 
    OfftakerType,
    OfftakerCreditQuality,
    TariffCurrency,
    TariffIndexation,
    OfftakeStructure,
    PaymentSecurity,
    PaymentHistory,
    FxRisk
} from './types';

// Each option is now an object with a value and a translation key
export const TECHNOLOGY_OPTIONS = Object.values(Technology).map(value => ({ value, labelKey: `technology.${value}` }));
export const PROJECT_STAGE_OPTIONS = Object.values(ProjectStage).map(value => ({ value, labelKey: `projectStage.${value}` }));
export const OFFTAKER_TYPE_OPTIONS = Object.values(OfftakerType).map(value => ({ value, labelKey: `offtakerType.${value}` }));
export const OFFTAKER_CREDIT_QUALITY_OPTIONS = Object.values(OfftakerCreditQuality).map(value => ({ value, labelKey: `offtakerCreditQuality.${value}` }));
export const TARIFF_CURRENCY_OPTIONS = Object.values(TariffCurrency).map(value => ({ value, labelKey: `tariffCurrency.${value}` }));
export const TARIFF_INDEXATION_OPTIONS = Object.values(TariffIndexation).map(value => ({ value, labelKey: `tariffIndexation.${value}` }));
export const OFFTAKE_STRUCTURE_OPTIONS = Object.values(OfftakeStructure).map(value => ({ value, labelKey: `offtakeStructure.${value}` }));
export const PAYMENT_SECURITY_OPTIONS = Object.values(PaymentSecurity).map(value => ({ value, labelKey: `paymentSecurity.${value}` }));
export const PAYMENT_HISTORY_OPTIONS = Object.values(PaymentHistory).map(value => ({ value, labelKey: `paymentHistory.${value}` }));
export const FX_RISK_OPTIONS = Object.values(FxRisk).map(value => ({ value, labelKey: `fxRisk.${value}` }));