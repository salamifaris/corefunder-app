import type { PpaInputs, ScoreResult, SubScores, QualitativeRiskLevel, Project, AnalysisItem } from '../types';
import { 
    ProjectStage,
    OfftakerCreditQuality, 
    TariffCurrency, 
    TariffIndexation, 
    PaymentSecurity, 
    OfftakeStructure, 
    PaymentHistory, 
    FxRisk 
} from '../types';

// Scoring functions for each component
const scoreOfftaker = (quality: OfftakerCreditQuality): number => {
  switch (quality) {
    case OfftakerCreditQuality.STRONG: return 30;
    case OfftakerCreditQuality.ACCEPTABLE: return 22;
    case OfftakerCreditQuality.WEAK: return 12;
    case OfftakerCreditQuality.UNKNOWN: return 8;
    default: return 0;
  }
};

const scoreCurrency = (currency: TariffCurrency, fxRisk: FxRisk): { score: number, flag?: AnalysisItem } => {
  let score = 0;
  let flag: AnalysisItem | undefined;

  switch (currency) {
    case TariffCurrency.HARD_CURRENCY:
      score = 20;
      break;
    case TariffCurrency.MIX:
      score = 14;
      break;
    case TariffCurrency.LOCAL_CURRENCY:
      if (fxRisk === FxRisk.HIGH) {
        score = 5;
        flag = { key: "flags.localCurrencyHighFxRisk" };
      } else if (fxRisk === FxRisk.MODERATE) {
        score = 8;
      } else {
        score = 12;
      }
      break;
  }
  return { score, flag };
};

const scoreIndexation = (indexation: TariffIndexation, currency: TariffCurrency, fxRisk: FxRisk): { score: number, flag?: AnalysisItem } => {
  let score = 0;
  let flag: AnalysisItem | undefined;

  switch (indexation) {
    case TariffIndexation.INDEXED:
      score = 15;
      break;
    case TariffIndexation.PARTIALLY_INDEXED:
      score = 10;
      break;
    case TariffIndexation.NOT_INDEXED:
    case TariffIndexation.UNKNOWN:
      score = 2;
      if (currency === TariffCurrency.LOCAL_CURRENCY && (fxRisk === FxRisk.HIGH || fxRisk === FxRisk.MODERATE)) {
         flag = { key: "flags.unindexedLocalCurrency" };
      } else {
         flag = { key: "flags.noIndexation" };
      }
      break;
  }
  return { score, flag };
};

const scoreTenor = (tenor: number): number => {
  if (tenor >= 15) return 10;
  if (tenor >= 10) return 7;
  return 3;
};

const scoreSecurity = (security: PaymentSecurity): { score: number, flag?: AnalysisItem } => {
  switch (security) {
    case PaymentSecurity.LC:
    case PaymentSecurity.SOVEREIGN_GUARANTEE:
    case PaymentSecurity.ESCROW:
      return { score: 15 };
    case PaymentSecurity.PARENT_GUARANTEE:
      return { score: 10 };
    case PaymentSecurity.NONE:
    case PaymentSecurity.UNKNOWN:
      return { score: 2, flag: { key: "flags.noPaymentSecurity" } };
    default:
      return { score: 0 };
  }
};

const scoreStructure = (structure: OfftakeStructure, history: PaymentHistory): { score: number, flag?: AnalysisItem } => {
  let score = 0;
  let flag: AnalysisItem | undefined;

  if (structure === OfftakeStructure.FIRM_TOP) score += 6;
  else if (structure === OfftakeStructure.PARTIALLY_FIRM) score += 3;
  else {
    score += 0;
    flag = { key: "flags.highMerchantExposure" };
  }

  if (history === PaymentHistory.ON_TIME) score += 4;
  else if (history === PaymentHistory.NEW_OFFTAKER) score += 2;
  else if (history === PaymentHistory.REGULAR_DELAYS) {
    score += 1;
    flag = { key: "flags.paymentDelays" };
  } else if (history === PaymentHistory.SEVERE_ARREARS) {
    score += 0;
    flag = { key: "flags.severeArrears" };
  }
  
  return { score: Math.min(score, 10), flag };
};

const getQualitativeRiskLevel = (score: number): QualitativeRiskLevel => {
  if (score >= 80) return "Low";
  if (score >= 60) return "Moderate";
  return "High";
};

const generateNoPpaAnalysis = (stage: ProjectStage) => {
    const weaknesses: AnalysisItem[] = [{ key: "noPpa.weakness" }];
    let recommendations: AnalysisItem[] = [];

    if (stage === ProjectStage.EARLY_STAGE) {
        recommendations = [
            { key: "noPpa.early.rec1" },
            { key: "noPpa.early.rec2" },
            { key: "noPpa.early.rec3" },
            { key: "noPpa.early.rec4" },
            { key: "noPpa.early.rec5" }
        ];
    } else { // Development or Late stage
        recommendations = [
            { key: "noPpa.late.rec1" },
            { key: "noPpa.late.rec2" },
            { key: "noPpa.late.rec3" },
            { key: "noPpa.late.rec4" }
        ];
    }
    return { strengths: [], weaknesses, recommendations, flags: weaknesses };
}

// Stage-specific analysis generators
const generateEarlyStageAnalysis = (): { strengths: AnalysisItem[], weaknesses: AnalysisItem[], recommendations: AnalysisItem[] } => {
    return {
        strengths: [],
        weaknesses: [],
        recommendations: [
            { key: "earlyStage.recs.rec1" },
            { key: "earlyStage.recs.rec2" },
            { key: "earlyStage.recs.rec3" },
            { key: "earlyStage.recs.rec4" },
            { key: "earlyStage.recs.rec5" }
        ]
    };
};

const generateLateStageAnalysis = (inputs: PpaInputs, subScores: SubScores, flags: AnalysisItem[]): { strengths: AnalysisItem[], weaknesses: AnalysisItem[], recommendations: AnalysisItem[] } => {
    const strengths: AnalysisItem[] = [];
    const weaknesses: AnalysisItem[] = [...flags];
    const recommendations: AnalysisItem[] = [];

    // Strengths
    if (subScores.offtaker > 25) strengths.push({ key: "strengths.strongOfftaker" });
    if (inputs.tariffCurrency === TariffCurrency.HARD_CURRENCY) strengths.push({ key: "strengths.hardCurrency" });
    if (inputs.tariffIndexation === TariffIndexation.INDEXED) strengths.push({ key: "strengths.fullIndexation" });
    if (subScores.tenor > 8) strengths.push({ key: "strengths.longTenor", variables: { tenor: inputs.ppaTenor } });
    if (subScores.security > 12) strengths.push({ key: "strengths.robustSecurity", variables: { security: inputs.paymentSecurity }});
    if (inputs.offtakeStructure === OfftakeStructure.FIRM_TOP && inputs.paymentHistory === PaymentHistory.ON_TIME) strengths.push({ key: "strengths.firmToP" });

    // Weaknesses & Recommendations
    if (subScores.offtaker <= 15) {
        weaknesses.push({ key: "weaknesses.offtakerCredit", variables: { quality: inputs.offtakerCreditQuality }});
        recommendations.push({ key: "recs.offtakerCredit" });
    }
    if (inputs.tariffCurrency === TariffCurrency.LOCAL_CURRENCY && inputs.countryFxRisk === FxRisk.HIGH) {
        recommendations.push({ key: "recs.currencyHedging" });
    }
    if (inputs.tariffIndexation !== TariffIndexation.INDEXED) {
        weaknesses.push({ key: "weaknesses.noIndexation" });
        recommendations.push({ key: "recs.indexationClause" });
    }
    if (subScores.tenor <= 5) {
        weaknesses.push({ key: "weaknesses.shortTenor", variables: { tenor: inputs.ppaTenor } });
        recommendations.push({ key: "recs.extendTenor" });
    }
    if (subScores.security <= 7) {
        weaknesses.push({ key: "weaknesses.insufficientSecurity", variables: { security: inputs.paymentSecurity }});
        recommendations.push({ key: "recs.strengthenSecurity" });
    }
    if (inputs.paymentHistory === PaymentHistory.REGULAR_DELAYS || inputs.paymentHistory === PaymentHistory.SEVERE_ARREARS) {
        weaknesses.push({ key: "weaknesses.poorPaymentHistory", variables: { history: inputs.paymentHistory }});
        recommendations.push({ key: "recs.paymentMechanism" });
    }
    if (inputs.offtakeStructure !== OfftakeStructure.FIRM_TOP) {
        weaknesses.push({ key: "weaknesses.notFirmToP" });
        recommendations.push({ key: "recs.clarifyOfftake" });
    }

    if (strengths.length > 4 && weaknesses.length === 0) {
        recommendations.push({ key: "recs.strongProfile" });
    } else if (recommendations.length === 0) {
        recommendations.push({ key: "recs.strongProfile" });
    }

    return { strengths, weaknesses, recommendations };
};

export const calculateRevenueStabilityScore = (project: Project, inputs?: PpaInputs): ScoreResult => {
  if (!inputs) {
    const { strengths, weaknesses, recommendations, flags } = generateNoPpaAnalysis(project.stage);
    return {
      revenueStabilityScore: 0,
      subScores: { offtaker: 0, currency: 0, indexation: 0, tenor: 0, security: 0, structure: 0 },
      qualitativeRiskLevel: 'High',
      informationCompletion: project.stage === ProjectStage.EARLY_STAGE ? 33 : project.stage === ProjectStage.DEVELOPMENT_STAGE ? 66 : 90,
      flags,
      strengths,
      weaknesses,
      recommendations,
    };
  }

  const flags: AnalysisItem[] = [];
  
  const offtakerScore = scoreOfftaker(inputs.offtakerCreditQuality);
  const { score: currencyScore, flag: currencyFlag } = scoreCurrency(inputs.tariffCurrency, inputs.countryFxRisk);
  if(currencyFlag) flags.push(currencyFlag);

  const { score: indexationScore, flag: indexationFlag } = scoreIndexation(inputs.tariffIndexation, inputs.tariffCurrency, inputs.countryFxRisk);
  if(indexationFlag) flags.push(indexationFlag);

  const tenorScore = scoreTenor(inputs.ppaTenor);
  
  const { score: securityScore, flag: securityFlag } = scoreSecurity(inputs.paymentSecurity);
  if(securityFlag) flags.push(securityFlag);

  const { score: structureScore, flag: structureFlag } = scoreStructure(inputs.offtakeStructure, inputs.paymentHistory);
  if(structureFlag) flags.push(structureFlag);

  const subScores: SubScores = {
    offtaker: offtakerScore,
    currency: currencyScore,
    indexation: indexationScore,
    tenor: tenorScore,
    security: securityScore,
    structure: structureScore,
  };

  const rawTotalScore = Object.values(subScores).reduce((acc, score) => acc + score, 0);

  let revenueStabilityScore = 0;
  let informationCompletion = 0;
  let analysis: { strengths: AnalysisItem[]; weaknesses: AnalysisItem[]; recommendations: AnalysisItem[] };

  const lateStageAnalysis = generateLateStageAnalysis(inputs, subScores, flags);

  switch (project.stage) {
    case ProjectStage.EARLY_STAGE:
      revenueStabilityScore = Math.min(rawTotalScore, 50);
      informationCompletion = 33;
      analysis = generateEarlyStageAnalysis();
      break;
    case ProjectStage.DEVELOPMENT_STAGE:
      revenueStabilityScore = Math.min(rawTotalScore, 80);
      informationCompletion = 66;
      // For dev stage, we show late-stage analysis but with a capped score
      analysis = lateStageAnalysis;
      break;
    case ProjectStage.LATE_STAGE:
    default:
      revenueStabilityScore = rawTotalScore;
      informationCompletion = 100;
      analysis = lateStageAnalysis;
      break;
  }

  const qualitativeRiskLevel = getQualitativeRiskLevel(rawTotalScore);

  return {
    revenueStabilityScore: Math.round(revenueStabilityScore),
    subScores,
    qualitativeRiskLevel,
    informationCompletion,
    flags,
    ...analysis,
  };
};