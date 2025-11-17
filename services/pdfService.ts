import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import type { ScoreResult, Project, AnalysisItem } from '../types';
import { ProjectStage } from '../types';


export const generatePdf = async (result: ScoreResult, project: Project, t: (key: string, vars?: any) => string): Promise<void> => {
    const reportElement = document.createElement('div');
    reportElement.style.position = 'absolute';
    reportElement.style.left = '-9999px';
    reportElement.style.width = '1000px';
    reportElement.style.padding = '40px';
    reportElement.style.fontFamily = 'Helvetica, Arial, sans-serif';
    reportElement.style.color = '#333';
    reportElement.style.backgroundColor = '#fff';

    const scoreColor = result.qualitativeRiskLevel === 'Low' ? 'green' : result.qualitativeRiskLevel === 'Moderate' ? 'orange' : 'red';

    const subScoresHtml = Object.entries(result.subScores).map(([key, value]) => {
        const maxScores: {[key: string]: number} = { offtaker: 30, currency: 20, indexation: 15, tenor: 10, security: 15, structure: 10 };
        return `
            <div style="margin-bottom: 10px;">
                <strong style="text-transform: capitalize;">${t(`subScore.${key}`)}:</strong> ${value}/${maxScores[key]}
            </div>
        `;
    }).join('');

    const listToHtml = (items: AnalysisItem[], title: string) => `
        <div style="margin-top: 20px;">
            <h3 style="font-size: 1.2rem; font-weight: bold; border-bottom: 1px solid #ddd; padding-bottom: 5px; margin-bottom: 10px;">${title}</h3>
            <ul style="list-style-type: disc; padding-left: 20px;">
                ${items.map(item => `<li style="margin-bottom: 5px;">${t(item.key, item.variables)}</li>`).join('')}
            </ul>
        </div>
    `;
    
    reportElement.innerHTML = `
        <div style="border-bottom: 2px solid #2563eb; padding-bottom: 10px; margin-bottom: 20px;">
            <h1 style="font-size: 2rem; font-weight: bold; color: #1e3a8a;">CoreFunder ${t(`stageTitle.${project.stage}`)}</h1>
        </div>
        
        <h2 style="font-size: 1.5rem; font-weight: bold; margin-bottom: 10px;">${t('pdf.project')}: ${project.name}</h2>
        <p><strong>${t('pdf.country')}:</strong> ${project.country}</p>
        <p><strong>${t('pdf.technology')}:</strong> ${project.technology}, ${project.capacity} MW</p>
        <p><strong>${t('pdf.date')}:</strong> ${new Date().toLocaleDateString()}</p>
        
        <div style="margin-top: 30px; padding: 20px; border: 1px solid #ddd; border-radius: 8px; background-color: #f9fafb;">
            <h3 style="font-size: 1.2rem; font-weight: bold; margin-bottom: 10px;">
                ${t(project.stage === ProjectStage.EARLY_STAGE ? 'pdf.readinessScore' : 'pdf.revenueScore')}
            </h3>
            <div style="font-size: 3rem; font-weight: bold; color: ${scoreColor};">${result.revenueStabilityScore}/${project.stage === ProjectStage.EARLY_STAGE ? '50' : project.stage === ProjectStage.DEVELOPMENT_STAGE ? '80' : '100'}</div>
            <div style="font-size: 1.2rem; font-weight: bold;">${t('pdf.riskLevel')}: ${t(`riskLevel.${result.qualitativeRiskLevel}`)}</div>
        </div>

        <div style="margin-top: 20px;">
            <h3 style="font-size: 1.2rem; font-weight: bold; margin-bottom: 10px;">${t('pdf.infoCompleteness')}</h3>
            <div style="width: 100%; background-color: #e5e7eb; border-radius: 9999px; height: 10px;">
                <div style="width: ${result.informationCompletion}%; background-color: #2563eb; height: 10px; border-radius: 9999px;"></div>
            </div>
            <p style="text-align: right; font-size: 0.9rem; margin-top: 4px;">${result.informationCompletion}%</p>
        </div>

        <div style="margin-top: 20px;">
            <h3 style="font-size: 1.2rem; font-weight: bold; margin-bottom: 10px;">${t('results.scoreBreakdown')}</h3>
            ${subScoresHtml}
        </div>
        
        ${result.strengths.length > 0 ? listToHtml(result.strengths, t('results.strengths')) : ''}
        ${result.weaknesses.length > 0 ? listToHtml(result.weaknesses, t('results.weaknesses')) : ''}
        ${listToHtml(result.recommendations, t(project.stage === ProjectStage.EARLY_STAGE ? 'results.recsTitleEarly' : 'results.recsTitleLate'))}

        <div style="margin-top: 40px; text-align: center; font-size: 0.8rem; color: #888;">
            ${t('pdf.footer')}
        </div>
    `;

    document.body.appendChild(reportElement);

    const canvas = await html2canvas(reportElement, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');

    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    
    pdf.save(`CoreFunder_Snapshot_${project.name.replace(/\s/g, '_')}.pdf`);

    document.body.removeChild(reportElement);
};