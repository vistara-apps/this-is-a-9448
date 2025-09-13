import React from 'react';
import { Heart, Play, Clock, CheckCircle } from 'lucide-react';
import TeamLogo from './TeamLogo';

const MatchCard = ({ match, onClick, onToggleFavoriteTeam, isFavoriteTeam, isPremium }) => {
  const getStatusIcon = () => {
    switch (match.status) {
      case 'live':
        return <Play className="w-4 h-4 text-accent" />;
      case 'upcoming':
        return <Clock className="w-4 h-4 text-yellow-400" />;
      case 'finished':
        return <CheckCircle className="w-4 h-4 text-gray-400" />;
      default:
        return null;
    }
  };

  const getStatusText = () => {
    switch (match.status) {
      case 'live':
        return `${match.minute}'`;
      case 'upcoming':
        return new Date(match.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      case 'finished':
        return 'FT';
      default:
        return '';
    }
  };

  return (
    <div 
      className="bg-white bg-opacity-10 backdrop-blur-lg rounded-lg p-4 hover:bg-opacity-20 transition-all duration-200 cursor-pointer border border-white border-opacity-10 hover:border-opacity-20"
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          {getStatusIcon()}
          <span className="text-xs font-medium text-gray-300">
            {match.league}
          </span>
        </div>
        <div className="flex items-center space-x-2 text-xs font-semibold">
          <span className={`${match.status === 'live' ? 'text-accent' : 'text-gray-300'}`}>
            {getStatusText()}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        {/* Home Team */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <TeamLogo team={match.homeTeam} />
            <span className="text-white font-medium">{match.homeTeam}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavoriteTeam(match.homeTeam);
              }}
              className="opacity-0 group-hover:opacity-100 hover:opacity-100 transition-opacity"
            >
              <Heart 
                className={`w-4 h-4 ${
                  isFavoriteTeam(match.homeTeam) 
                    ? 'text-accent fill-current' 
                    : 'text-gray-400 hover:text-accent'
                }`} 
              />
            </button>
          </div>
          <span className="text-2xl font-bold text-white">{match.homeScore}</span>
        </div>

        {/* Away Team */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <TeamLogo team={match.awayTeam} />
            <span className="text-white font-medium">{match.awayTeam}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavoriteTeam(match.awayTeam);
              }}
              className="opacity-0 group-hover:opacity-100 hover:opacity-100 transition-opacity"
            >
              <Heart 
                className={`w-4 h-4 ${
                  isFavoriteTeam(match.awayTeam) 
                    ? 'text-accent fill-current' 
                    : 'text-gray-400 hover:text-accent'
                }`} 
              />
            </button>
          </div>
          <span className="text-2xl font-bold text-white">{match.awayScore}</span>
        </div>
      </div>

      {/* Quick Stats Preview */}
      {match.status === 'live' && (
        <div className="mt-3 pt-3 border-t border-white border-opacity-10">
          <div className="flex justify-between text-xs text-gray-300">
            <span>Possession</span>
            <span>{match.stats.possession.home}% - {match.stats.possession.away}%</span>
          </div>
        </div>
      )}

      {!isPremium && (
        <div className="mt-2 text-xs text-gray-400 text-center">
          Upgrade for detailed stats
        </div>
      )}
    </div>
  );
};

export default MatchCard;