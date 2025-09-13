// Mock data for demonstration purposes
export const mockLeagues = [
  { leagueId: 'pl', name: 'Premier League', country: 'England' },
  { leagueId: 'laliga', name: 'La Liga', country: 'Spain' },
  { leagueId: 'bundesliga', name: 'Bundesliga', country: 'Germany' },
  { leagueId: 'seriea', name: 'Serie A', country: 'Italy' },
  { leagueId: 'ligue1', name: 'Ligue 1', country: 'France' },
];

export const mockMatches = [
  {
    matchId: '1',
    leagueId: 'pl',
    league: 'Premier League',
    homeTeam: 'Manchester United',
    awayTeam: 'Liverpool',
    homeScore: 2,
    awayScore: 1,
    status: 'live',
    minute: 73,
    startTime: new Date().toISOString(),
    stats: {
      possession: { home: 52, away: 48 },
      shotsOnTarget: { home: 4, away: 6 },
      totalShots: { home: 8, away: 12 },
      fouls: { home: 12, away: 8 },
      yellowCards: { home: 2, away: 3 },
      redCards: { home: 0, away: 0 }
    }
  },
  {
    matchId: '2',
    leagueId: 'pl',
    league: 'Premier League',
    homeTeam: 'Arsenal',
    awayTeam: 'Chelsea',
    homeScore: 0,
    awayScore: 0,
    status: 'live',
    minute: 34,
    startTime: new Date().toISOString(),
    stats: {
      possession: { home: 65, away: 35 },
      shotsOnTarget: { home: 2, away: 1 },
      totalShots: { home: 6, away: 3 },
      fouls: { home: 5, away: 9 },
      yellowCards: { home: 1, away: 2 },
      redCards: { home: 0, away: 0 }
    }
  },
  {
    matchId: '3',
    leagueId: 'laliga',
    league: 'La Liga',
    homeTeam: 'Real Madrid',
    awayTeam: 'Barcelona',
    homeScore: 3,
    awayScore: 2,
    status: 'finished',
    minute: 90,
    startTime: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    stats: {
      possession: { home: 45, away: 55 },
      shotsOnTarget: { home: 6, away: 8 },
      totalShots: { home: 14, away: 16 },
      fouls: { home: 18, away: 14 },
      yellowCards: { home: 4, away: 3 },
      redCards: { home: 1, away: 0 }
    }
  },
  {
    matchId: '4',
    leagueId: 'bundesliga',
    league: 'Bundesliga',
    homeTeam: 'Bayern Munich',
    awayTeam: 'Borussia Dortmund',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    minute: 0,
    startTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    stats: {
      possession: { home: 0, away: 0 },
      shotsOnTarget: { home: 0, away: 0 },
      totalShots: { home: 0, away: 0 },
      fouls: { home: 0, away: 0 },
      yellowCards: { home: 0, away: 0 },
      redCards: { home: 0, away: 0 }
    }
  },
  {
    matchId: '5',
    leagueId: 'seriea',
    league: 'Serie A',
    homeTeam: 'Juventus',
    awayTeam: 'AC Milan',
    homeScore: 1,
    awayScore: 2,
    status: 'live',
    minute: 67,
    startTime: new Date().toISOString(),
    stats: {
      possession: { home: 58, away: 42 },
      shotsOnTarget: { home: 3, away: 5 },
      totalShots: { home: 9, away: 11 },
      fouls: { home: 10, away: 12 },
      yellowCards: { home: 3, away: 1 },
      redCards: { home: 0, away: 0 }
    }
  },
  {
    matchId: '6',
    leagueId: 'ligue1',
    league: 'Ligue 1',
    homeTeam: 'PSG',
    awayTeam: 'Marseille',
    homeScore: 2,
    awayScore: 0,
    status: 'finished',
    minute: 90,
    startTime: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    stats: {
      possession: { home: 70, away: 30 },
      shotsOnTarget: { home: 7, away: 2 },
      totalShots: { home: 15, away: 6 },
      fouls: { home: 8, away: 16 },
      yellowCards: { home: 1, away: 4 },
      redCards: { home: 0, away: 1 }
    }
  }
];