import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface ScoreGaugeProps {
  score: number;
  maxScore: number;
}

const ScoreGauge: React.FC<ScoreGaugeProps> = ({ score, maxScore }) => {
  const data = [
    { name: 'Score', value: score },
    { name: 'Remaining', value: Math.max(0, maxScore - score) },
  ];
  
  const percentage = maxScore > 0 ? (score / 100) * 100 : 0;
  const riskLevel = percentage >= 80 ? 'Low' : percentage >= 60 ? 'Moderate' : 'High';
  const color = riskLevel === 'Low' ? '#16a34a' : riskLevel === 'Moderate' ? '#f59e0b' : '#dc2626';

  return (
    <div style={{ width: '200px', height: '200px', position: 'relative' }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            startAngle={180}
            endAngle={0}
            innerRadius={60}
            outerRadius={80}
            fill="#8884d8"
            paddingAngle={0}
            dataKey="value"
          >
            <Cell fill={color} />
            <Cell fill="#e5e7eb" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -20%)',
          textAlign: 'center',
        }}
      >
        <span className="text-4xl font-bold" style={{ color }}>
          {score}
        </span>
        <span className="text-lg text-gray-500">/{maxScore}</span>
      </div>
    </div>
  );
};

export default ScoreGauge;