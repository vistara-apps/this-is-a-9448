import React from 'react';
import { Bell, Search, User, Crown } from 'lucide-react';

const Header = ({ isPremium, setIsPremium }) => {
  return (
    <header className="bg-white bg-opacity-10 backdrop-blur-lg border-b border-white border-opacity-10 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search teams, leagues..."
              className="bg-white bg-opacity-20 border border-white border-opacity-20 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-accent w-80"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button 
            onClick={() => setIsPremium(!isPremium)}
            className="relative p-2 text-gray-300 hover:text-white transition-colors"
            title={isPremium ? "Premium Active" : "Upgrade to Premium"}
          >
            <Crown className={`w-5 h-5 ${isPremium ? 'text-yellow-400' : ''}`} />
          </button>
          
          <button className="relative p-2 text-gray-300 hover:text-white transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full"></span>
          </button>
          
          <button className="flex items-center space-x-2 bg-white bg-opacity-20 rounded-lg px-3 py-2 text-white hover:bg-opacity-30 transition-colors">
            <User className="w-4 h-4" />
            <span className="text-sm font-medium">
              {isPremium ? 'Premium User' : 'Free User'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;