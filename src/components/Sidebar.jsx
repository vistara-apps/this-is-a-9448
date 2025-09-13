import React from 'react';
import { 
  Home, 
  Heart, 
  Trophy, 
  Clock, 
  CheckCircle, 
  Settings,
  Crown
} from 'lucide-react';

const Sidebar = ({ activeView, setActiveView, favorites, isPremium }) => {
  const menuItems = [
    { id: 'live', label: 'Live Matches', icon: Home },
    { id: 'favorites', label: 'My Favorites', icon: Heart, count: favorites.teams.length + favorites.leagues.length },
    { id: 'upcoming', label: 'Upcoming', icon: Clock },
    { id: 'finished', label: 'Finished', icon: CheckCircle },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="w-64 bg-black bg-opacity-20 backdrop-blur-lg border-r border-white border-opacity-10">
      <div className="p-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <Trophy className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold text-white">GoalTracker</h1>
          {isPremium && <Crown className="w-4 h-4 text-yellow-400" />}
        </div>
      </div>

      <nav className="px-3">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center justify-between px-3 py-3 rounded-lg mb-1 transition-all duration-200 ${
                isActive 
                  ? 'bg-white bg-opacity-20 text-white' 
                  : 'text-gray-300 hover:bg-white hover:bg-opacity-10 hover:text-white'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </div>
              {item.count > 0 && (
                <span className="bg-accent text-white text-xs rounded-full px-2 py-1">
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="mt-8 px-6">
        <div className="bg-gradient-to-r from-accent to-primary rounded-lg p-4">
          <h3 className="text-white font-semibold mb-2">
            {isPremium ? 'Premium Active' : 'Upgrade to Premium'}
          </h3>
          <p className="text-white text-sm opacity-90 mb-3">
            {isPremium 
              ? 'Enjoy unlimited access to all features'
              : 'Unlock advanced stats and unlimited favorites'
            }
          </p>
          {!isPremium && (
            <button className="w-full bg-white text-primary text-sm font-semibold py-2 rounded-md hover:bg-gray-100 transition-colors">
              Upgrade Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;