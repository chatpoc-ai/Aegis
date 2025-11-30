import React from 'react';
import { StatMetric } from '../types';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface StatCardProps {
  metric: StatMetric;
  icon: React.ElementType;
}

const StatCard: React.FC<StatCardProps> = ({ metric, icon: Icon }) => {
  const isPositive = metric.trend === 'up';
  const isNeutral = metric.trend === 'neutral';

  return (
    <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl hover:border-slate-700 transition-colors">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 bg-slate-800 rounded-lg text-indigo-400">
          <Icon className="w-6 h-6" />
        </div>
        <div className={`flex items-center space-x-1 text-xs font-medium px-2 py-1 rounded-full ${
          isPositive ? 'bg-green-500/10 text-green-400' : isNeutral ? 'bg-slate-500/10 text-slate-400' : 'bg-red-500/10 text-red-400'
        }`}>
          {isPositive ? <TrendingUp className="w-3 h-3" /> : isNeutral ? <Minus className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          <span>{metric.change}%</span>
        </div>
      </div>
      <h3 className="text-slate-500 text-sm font-medium">{metric.label}</h3>
      <p className="text-2xl font-bold text-white mt-1">{metric.value}</p>
    </div>
  );
};

export default StatCard;