import React from 'react';
import { Bell, Crown, Smartphone, Mail, Volume2 } from 'lucide-react';
import NotificationToggle from './NotificationToggle';

const Settings = ({ notifications, setNotifications, isPremium }) => {
  const handleNotificationChange = (type, value) => {
    setNotifications(prev => ({
      ...prev,
      [type]: value
    }));
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-semibold text-white mb-6">Settings</h1>

      {/* Notification Settings */}
      <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-lg p-6 border border-white border-opacity-10">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
          <Bell className="w-5 h-5" />
          <span>Notification Preferences</span>
        </h2>

        <div className="space-y-4">
          <NotificationToggle
            label="Goal Notifications"
            description="Get notified when goals are scored"
            checked={notifications.goals}
            onChange={(checked) => handleNotificationChange('goals', checked)}
            icon={<Volume2 className="w-4 h-4" />}
          />

          <NotificationToggle
            label="Half-Time Alerts"
            description="Receive updates at half-time"
            checked={notifications.halfTime}
            onChange={(checked) => handleNotificationChange('halfTime', checked)}
            icon={<Clock className="w-4 h-4" />}
            isPremium={!isPremium}
          />

          <NotificationToggle
            label="Full-Time Results"
            description="Get final score notifications"
            checked={notifications.fullTime}
            onChange={(checked) => handleNotificationChange('fullTime', checked)}
            icon={<CheckCircle className="w-4 h-4" />}
          />

          <NotificationToggle
            label="Favorite Team Updates"
            description="Enhanced alerts for your favorite teams"
            checked={notifications.favoriteTeams || false}
            onChange={(checked) => handleNotificationChange('favoriteTeams', checked)}
            icon={<Heart className="w-4 h-4" />}
            isPremium={!isPremium}
          />
        </div>
      </div>

      {/* Premium Features */}
      <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-lg p-6 border border-white border-opacity-10">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
          <Crown className="w-5 h-5" />
          <span>Premium Features</span>
        </h2>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-white bg-opacity-5 rounded-lg">
            <div>
              <h3 className="text-white font-medium">Advanced Statistics</h3>
              <p className="text-gray-300 text-sm">Detailed match stats and player performance</p>
            </div>
            <div className={`w-4 h-4 rounded-full ${isPremium ? 'bg-green-500' : 'bg-gray-500'}`} />
          </div>

          <div className="flex items-center justify-between p-4 bg-white bg-opacity-5 rounded-lg">
            <div>
              <h3 className="text-white font-medium">Unlimited Favorites</h3>
              <p className="text-gray-300 text-sm">Follow as many teams and leagues as you want</p>
            </div>
            <div className={`w-4 h-4 rounded-full ${isPremium ? 'bg-green-500' : 'bg-gray-500'}`} />
          </div>

          <div className="flex items-center justify-between p-4 bg-white bg-opacity-5 rounded-lg">
            <div>
              <h3 className="text-white font-medium">Custom Alerts</h3>
              <p className="text-gray-300 text-sm">Set personalized notifications for specific events</p>
            </div>
            <div className={`w-4 h-4 rounded-full ${isPremium ? 'bg-green-500' : 'bg-gray-500'}`} />
          </div>

          <div className="flex items-center justify-between p-4 bg-white bg-opacity-5 rounded-lg">
            <div>
              <h3 className="text-white font-medium">Historical Data</h3>
              <p className="text-gray-300 text-sm">Access past match results and statistics</p>
            </div>
            <div className={`w-4 h-4 rounded-full ${isPremium ? 'bg-green-500' : 'bg-gray-500'}`} />
          </div>
        </div>

        {!isPremium && (
          <div className="mt-6 p-4 bg-gradient-to-r from-accent to-primary rounded-lg">
            <h3 className="text-white font-semibold mb-2">Upgrade to Premium</h3>
            <p className="text-white text-sm opacity-90 mb-4">
              Get access to all premium features for just $2.99/month
            </p>
            <button className="w-full bg-white text-primary font-semibold py-2 rounded-lg hover:bg-gray-100 transition-colors">
              Start Free Trial
            </button>
          </div>
        )}
      </div>

      {/* App Info */}
      <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-lg p-6 border border-white border-opacity-10">
        <h2 className="text-lg font-semibold text-white mb-4">About GoalTracker</h2>
        <div className="space-y-2 text-sm text-gray-300">
          <p>Version: 1.0.0</p>
          <p>Last Updated: December 2024</p>
          <p>© 2024 GoalTracker. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default Settings;