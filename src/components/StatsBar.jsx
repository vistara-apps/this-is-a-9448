import React from 'react';

const StatsBar = ({ label, homeValue, awayValue, suffix = '' }) => {
  const total = homeValue + awayValue;
  const homePercentage = total > 0 ? (homeValue / total) * 100 : 50;
  const awayPercentage = total > 0 ? (awayValue / total) * 100 : 50;

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm text-white font-medium">{homeValue}{suffix}</span>
        <span className="text-sm text-gray-300">{label}</span>
        <span className="text-sm text-white font-medium">{awayValue}{suffix}</span>
      </div>
      
      <div className="flex h-2 bg-gray-700 rounded-full overflow-hidden">
        <div 
          className="bg-blue-500 transition-all duration-300"
          style={{ width: `${homePercentage}%` }}
        />
        <div 
          className="bg-red-500 transition-all duration-300"
          style={{ width: `${awayPercentage}%` }}
        />
      </div>
    </div>
  );
};

export default StatsBar;