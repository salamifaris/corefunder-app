export enum Technology {
  SOLAR_PV = "Solar PV",
  SOLAR_BESS = "Solar + BESS",
}

export enum ProjectStage {
  EARLY_STAGE = "Early Stage",
  DEVELOPMENT_STAGE = "Development Stage",
  LATE_STAGE = "Late Stage / Pre-Financial Close",
}

export enum Language {
  EN = "en",
  FR = "fr",
}

export interface Project {
  name: string;
  country: string;
  technology: Technology;
  capacity: number;
  stage: ProjectStage;
  ppaFile: File | null;
  modelFile: File | null;
  email?: string;
}

export enum OfftakerType {
  STATE_UTILITY = "State utility",
  IPP = "IPP",
  LARGE_INDUSTRIAL = "Large industrial",
  CI = "Commercial & Industrial (C&I)",
  OTHER = "Other",
}

export enum OfftakerCreditQuality {
  STRONG = "Strong / investment grade equivalent",
  ACCEPTABLE = "Acceptable but not rated",
  WEAK = "Weak / highly leveraged",
  UNKNOWN = "Unknown",
}

export enum TariffCurrency {
  HARD_CURRENCY = "Hard currency (USD/EUR)",
  LOCAL_CURRENCY = "Local currency",
  MIX = "Mix",
}

export enum TariffIndexation {
  INDEXED = "Indexed to inflation",
  PARTIALLY_INDEXED = "Partially indexed",
  NOT_INDEXED = "Not indexed",
  UNKNOWN = "Unknown",
}

export enum OfftakeStructure {
  FIRM_TOP = "Firm take-or-pay",
  PARTIALLY_FIRM = "Partially firm / dispatchable",
  MERCHANT = "Mostly merchant",
  NOT_SURE = "Not sure",
}

export enum PaymentSecurity {
  LC = "Letter of Credit",
  ESCROW = "Escrow account",
  SOVEREIGN_GUARANTEE = "Sovereign guarantee",
  PARENT_GUARANTEE = "Parent guarantee",
  NONE = "None",
  UNKNOWN = "Unknown",
}

export enum PaymentHistory {
  ON_TIME = "Pays on time",
  REGULAR_DELAYS = "Regular delays (30–90 days)",
  SEVERE_ARREARS = "Severe arrears",
  NEW_OFFTAKER = "New offtaker / no history",
}

export enum FxRisk {
  LOW = "Low FX risk",
  MODERATE = "Moderate FX risk",
  HIGH = "High FX risk",
}

export interface PpaInputs {
  offtakerType: OfftakerType;
  offtakerCreditQuality: OfftakerCreditQuality;
  ppaTenor: number;
  tariffCurrency: TariffCurrency;
  tariffIndexation: TariffIndexation;
  offtakeStructure: OfftakeStructure;
  paymentSecurity: PaymentSecurity;
  paymentHistory: PaymentHistory;
  countryFxRisk: FxRisk;
}

export interface SubScores {
  offtaker: number;
  currency: number;
  indexation: number;
  tenor: number;
  security: number;
  structure: number;
}

export type QualitativeRiskLevel = "Low" | "Moderate" | "High";

export interface AnalysisItem {
    key: string;
    variables?: Record<string, string | number>;
}

export interface ScoreResult {
  revenueStabilityScore: number;
  subScores: SubScores;
  qualitativeRiskLevel: QualitativeRiskLevel;
  informationCompletion: number; // Percentage
  flags: AnalysisItem[];
  strengths: AnalysisItem[];
  weaknesses: AnalysisItem[];
  recommendations: AnalysisItem[];
}