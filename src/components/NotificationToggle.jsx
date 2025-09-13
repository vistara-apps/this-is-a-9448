import React from 'react';
import { Crown } from 'lucide-react';

const NotificationToggle = ({ 
  label, 
  description, 
  checked, 
  onChange, 
  icon, 
  isPremium = false 
}) => {
  return (
    <div className="flex items-center justify-between p-4 bg-white bg-opacity-5 rounded-lg">
      <div className="flex items-start space-x-3">
        <div className="mt-1 text-gray-300">
          {icon}
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <h3 className="text-white font-medium">{label}</h3>
            {isPremium && <Crown className="w-4 h-4 text-yellow-400" />}
          </div>
          <p className="text-gray-300 text-sm">{description}</p>
          {isPremium && (
            <p className="text-yellow-400 text-xs mt-1">Premium feature</p>
          )}
        </div>
      </div>
      
      <label className="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          disabled={isPremium}
          className="sr-only peer"
        />
        <div className={`relative w-11 h-6 rounded-full peer transition-colors duration-200 ${
          isPremium 
            ? 'bg-gray-600 cursor-not-allowed' 
            : checked 
              ? 'bg-accent' 
              : 'bg-gray-600'
        } peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-accent peer-focus:ring-opacity-25`}>
          <div className={`absolute top-[2px] left-[2px] bg-white rounded-full h-5 w-5 transition-transform duration-200 ${
            checked && !isPremium ? 'translate-x-full' : ''
          }`} />
        </div>
      </label>
    </div>
  );
};

export default NotificationToggle;