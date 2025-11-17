import React from 'react';
import type { SubScores } from '../../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface ScoreBreakdownProps {
  subScores: SubScores;
}

const MAX_SCORES = {
  offtaker: 30,
  currency: 20,
  indexation: 15,
  tenor: 10,
  security: 15,
  structure: 10,
};

const ScoreBreakdown: React.FC<ScoreBreakdownProps> = ({ subScores }) => {
  const data = Object.entries(subScores).map(([key, value]) => ({
    name: key.charAt(0).toUpperCase() + key.slice(1),
    score: value,
    maxScore: MAX_SCORES[key as keyof SubScores],
  }));

  const getBarColor = (score: number, maxScore: number) => {
    const percentage = (score / maxScore) * 100;
    if (percentage >= 80) return '#16a34a'; // Green
    if (percentage >= 50) return '#f59e0b'; // Yellow
    return '#dc2626'; // Red
  };

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
        <XAxis type="number" hide />
        <YAxis 
            dataKey="name" 
            type="category" 
            axisLine={false} 
            tickLine={false}
            width={80}
        />
        <Tooltip
          cursor={{ fill: 'transparent' }}
          // FIX: The explicit type annotation `value: number` was too restrictive for recharts' `formatter` prop,
          // which can pass different types. Removing the annotation allows for more flexible type handling.
          // FIX: Explicitly type `value` as `any` to prevent incorrect type inference of `unknown`, which was causing downstream errors.
          formatter={(value: any, name, props) => [`${value}/${props.payload.maxScore}`, props.payload.name]}
        />
        <Bar dataKey="score" barSize={20} radius={[0, 10, 10, 0]}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={getBarColor(entry.score, entry.maxScore)} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default ScoreBreakdown;