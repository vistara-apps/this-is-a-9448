import React from 'react';
import { ArrowLeft, Heart, BarChart3, Clock, Users, Target } from 'lucide-react';
import TeamLogo from './TeamLogo';
import StatsBar from './StatsBar';

const MatchDetails = ({ match, onBack, onToggleFavoriteTeam, favorites, isPremium }) => {
  const isFavoriteTeam = (team) => favorites.teams.includes(team);

  return (
    <div className="h-full overflow-auto">
      <div className="flex items-center space-x-4 mb-6">
        <button
          onClick={onBack}
          className="p-2 rounded-lg bg-white bg-opacity-10 hover:bg-opacity-20 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-2xl font-semibold text-white">Match Details</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Match Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Score Display */}
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-lg p-6 border border-white border-opacity-10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-gray-300">{match.league}</span>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-accent" />
                <span className="text-accent font-semibold">
                  {match.status === 'live' ? `${match.minute}'` : match.status.toUpperCase()}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              {/* Home Team */}
              <div className="flex items-center space-x-4">
                <TeamLogo team={match.homeTeam} size="large" />
                <div>
                  <h2 className="text-xl font-bold text-white">{match.homeTeam}</h2>
                  <button
                    onClick={() => onToggleFavoriteTeam(match.homeTeam)}
                    className="flex items-center space-x-1 text-sm text-gray-300 hover:text-accent transition-colors"
                  >
                    <Heart 
                      className={`w-4 h-4 ${
                        isFavoriteTeam(match.homeTeam) 
                          ? 'text-accent fill-current' 
                          : 'text-gray-400'
                      }`} 
                    />
                    <span>{isFavoriteTeam(match.homeTeam) ? 'Remove' : 'Add'} Favorite</span>
                  </button>
                </div>
              </div>

              {/* Score */}
              <div className="text-4xl font-bold text-white">
                {match.homeScore} - {match.awayScore}
              </div>

              {/* Away Team */}
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <h2 className="text-xl font-bold text-white">{match.awayTeam}</h2>
                  <button
                    onClick={() => onToggleFavoriteTeam(match.awayTeam)}
                    className="flex items-center space-x-1 text-sm text-gray-300 hover:text-accent transition-colors"
                  >
                    <Heart 
                      className={`w-4 h-4 ${
                        isFavoriteTeam(match.awayTeam) 
                          ? 'text-accent fill-current' 
                          : 'text-gray-400'
                      }`} 
                    />
                    <span>{isFavoriteTeam(match.awayTeam) ? 'Remove' : 'Add'} Favorite</span>
                  </button>
                </div>
                <TeamLogo team={match.awayTeam} size="large" />
              </div>
            </div>
          </div>

          {/* Match Statistics */}
          {isPremium ? (
            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-lg p-6 border border-white border-opacity-10">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
                <BarChart3 className="w-5 h-5" />
                <span>Match Statistics</span>
              </h3>

              <div className="space-y-4">
                <StatsBar
                  label="Possession"
                  homeValue={match.stats.possession.home}
                  awayValue={match.stats.possession.away}
                  suffix="%"
                />
                <StatsBar
                  label="Shots on Target"
                  homeValue={match.stats.shotsOnTarget.home}
                  awayValue={match.stats.shotsOnTarget.away}
                />
                <StatsBar
                  label="Total Shots"
                  homeValue={match.stats.totalShots.home}
                  awayValue={match.stats.totalShots.away}
                />
                <StatsBar
                  label="Fouls"
                  homeValue={match.stats.fouls.home}
                  awayValue={match.stats.fouls.away}
                />
                <StatsBar
                  label="Yellow Cards"
                  homeValue={match.stats.yellowCards.home}
                  awayValue={match.stats.yellowCards.away}
                />
                <StatsBar
                  label="Red Cards"
                  homeValue={match.stats.redCards.home}
                  awayValue={match.stats.redCards.away}
                />
              </div>
            </div>
          ) : (
            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-lg p-6 border border-white border-opacity-10 text-center">
              <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Premium Statistics</h3>
              <p className="text-gray-300 mb-4">
                Unlock detailed match statistics including possession, shots, fouls, and cards.
              </p>
              <button className="bg-accent text-white px-6 py-2 rounded-lg font-semibold hover:bg-opacity-90 transition-colors">
                Upgrade to Premium
              </button>
            </div>
          )}
        </div>

        {/* Side Panel */}
        <div className="space-y-6">
          {/* Recent Form */}
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-lg p-4 border border-white border-opacity-10">
            <h3 className="text-sm font-semibold text-white mb-3">Recent Form</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300">{match.homeTeam}</span>
                <div className="flex space-x-1">
                  {['W', 'W', 'L', 'D', 'W'].map((result, index) => (
                    <span
                      key={index}
                      className={`w-6 h-6 rounded-full text-xs font-semibold flex items-center justify-center ${
                        result === 'W' ? 'bg-green-500' :
                        result === 'L' ? 'bg-red-500' : 'bg-yellow-500'
                      } text-white`}
                    >
                      {result}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300">{match.awayTeam}</span>
                <div className="flex space-x-1">
                  {['L', 'W', 'W', 'L', 'D'].map((result, index) => (
                    <span
                      key={index}
                      className={`w-6 h-6 rounded-full text-xs font-semibold flex items-center justify-center ${
                        result === 'W' ? 'bg-green-500' :
                        result === 'L' ? 'bg-red-500' : 'bg-yellow-500'
                      } text-white`}
                    >
                      {result}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Head to Head */}
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-lg p-4 border border-white border-opacity-10">
            <h3 className="text-sm font-semibold text-white mb-3">Head to Head (Last 5)</h3>
            <div className="text-center">
              <div className="flex justify-center space-x-4 text-2xl font-bold text-white mb-2">
                <span>2</span>
                <span>-</span>
                <span>3</span>
              </div>
              <div className="flex justify-center space-x-4 text-xs text-gray-300">
                <span>{match.homeTeam}</span>
                <span>Wins</span>
                <span>{match.awayTeam}</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-lg p-4 border border-white border-opacity-10">
            <h3 className="text-sm font-semibold text-white mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full bg-accent text-white py-2 rounded-lg text-sm font-medium hover:bg-opacity-90 transition-colors">
                Set Goal Alert
              </button>
              <button className="w-full bg-white bg-opacity-20 text-white py-2 rounded-lg text-sm font-medium hover:bg-opacity-30 transition-colors">
                Share Match
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchDetails;