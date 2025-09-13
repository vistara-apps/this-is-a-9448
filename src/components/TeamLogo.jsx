import React from 'react';
import { Shield } from 'lucide-react';

const TeamLogo = ({ team, size = 'default' }) => {
  const sizeClasses = {
    small: 'w-6 h-6',
    default: 'w-8 h-8',
    large: 'w-12 h-12'
  };

  // Generate a color based on team name for consistency
  const getTeamColor = (teamName) => {
    const colors = [
      'bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500',
      'bg-purple-500', 'bg-pink-500', 'bg-indigo-500', 'bg-teal-500'
    ];
    
    const hash = teamName.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0);
      return a & a;
    }, 0);
    
    return colors[Math.abs(hash) % colors.length];
  };

  return (
    <div className={`${sizeClasses[size]} ${getTeamColor(team)} rounded-full flex items-center justify-center`}>
      <Shield className="w-1/2 h-1/2 text-white" />
    </div>
  );
};

export default TeamLogo;