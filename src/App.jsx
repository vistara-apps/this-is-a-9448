import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import MatchCard from './components/MatchCard';
import MatchDetails from './components/MatchDetails';
import Settings from './components/Settings';
import { mockMatches, mockLeagues } from './data/mockData';
import { useLocalStorage } from './hooks/useLocalStorage';

function App() {
  const [matches, setMatches] = useState(mockMatches);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [activeView, setActiveView] = useState('live');
  const [favorites, setFavorites] = useLocalStorage('favorites', { teams: [], leagues: [] });
  const [isPremium, setIsPremium] = useLocalStorage('isPremium', false);
  const [notifications, setNotifications] = useLocalStorage('notifications', {
    goals: true,
    halfTime: false,
    fullTime: true
  });

  // Simulate live updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMatches(prevMatches => 
        prevMatches.map(match => {
          if (match.status === 'live' && Math.random() > 0.95) {
            const isHomeGoal = Math.random() > 0.5;
            return {
              ...match,
              homeScore: isHomeGoal ? match.homeScore + 1 : match.homeScore,
              awayScore: !isHomeGoal ? match.awayScore + 1 : match.awayScore,
              stats: {
                ...match.stats,
                possession: {
                  home: Math.floor(Math.random() * 40) + 30,
                  away: Math.floor(Math.random() * 40) + 30
                }
              }
            };
          }
          return match;
        })
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const filteredMatches = matches.filter(match => {
    if (activeView === 'live') return match.status === 'live';
    if (activeView === 'favorites') {
      return favorites.teams.includes(match.homeTeam) || 
             favorites.teams.includes(match.awayTeam) ||
             favorites.leagues.includes(match.leagueId);
    }
    return match.status === activeView;
  });

  const toggleFavoriteTeam = (team) => {
    setFavorites(prev => ({
      ...prev,
      teams: prev.teams.includes(team) 
        ? prev.teams.filter(t => t !== team)
        : [...prev.teams, team]
    }));
  };

  const toggleFavoriteLeague = (leagueId) => {
    setFavorites(prev => ({
      ...prev,
      leagues: prev.leagues.includes(leagueId)
        ? prev.leagues.filter(l => l !== leagueId)
        : [...prev.leagues, leagueId]
    }));
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-pink-800">
      <Sidebar 
        activeView={activeView}
        setActiveView={setActiveView}
        favorites={favorites}
        isPremium={isPremium}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          isPremium={isPremium}
          setIsPremium={setIsPremium}
        />
        
        <main className="flex-1 overflow-hidden p-6">
          {activeView === 'settings' ? (
            <Settings 
              notifications={notifications}
              setNotifications={setNotifications}
              isPremium={isPremium}
            />
          ) : selectedMatch ? (
            <MatchDetails 
              match={selectedMatch}
              onBack={() => setSelectedMatch(null)}
              onToggleFavoriteTeam={toggleFavoriteTeam}
              favorites={favorites}
              isPremium={isPremium}
            />
          ) : (
            <div className="h-full">
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-semibold text-white capitalize">
                  {activeView === 'live' ? 'Live Matches' : 
                   activeView === 'favorites' ? 'My Favorites' : 
                   `${activeView} Matches`}
                </h1>
                <div className="text-accent text-sm font-medium">
                  {filteredMatches.length} matches
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 overflow-auto h-full pb-20">
                {filteredMatches.map(match => (
                  <MatchCard
                    key={match.matchId}
                    match={match}
                    onClick={() => setSelectedMatch(match)}
                    onToggleFavoriteTeam={toggleFavoriteTeam}
                    isFavoriteTeam={(team) => favorites.teams.includes(team)}
                    isPremium={isPremium}
                  />
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;