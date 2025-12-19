import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

const StatCard = ({ title, value, icon, color = 'blue' }) => {
  const { theme } = useContext(ThemeContext);
  const isDark = theme === 'dark';
  
  const colorClasses = {
    blue: isDark ? 'bg-blue-900 text-blue-300 border-blue-700' : 'bg-blue-100 text-blue-800 border-blue-200',
    red: isDark ? 'bg-red-900 text-red-300 border-red-700' : 'bg-red-100 text-red-800 border-red-200',
    green: isDark ? 'bg-green-900 text-green-300 border-green-700' : 'bg-green-100 text-green-800 border-green-200',
    orange: isDark ? 'bg-orange-900 text-orange-300 border-orange-700' : 'bg-orange-100 text-orange-800 border-orange-200',
  };

  return (
    <div className={`${colorClasses[color]} border rounded-lg p-6 shadow-sm`}>
      <div className="flex items-center justify-between">
        <div>
          <p className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'opacity-75'}`}>{title}</p>
          <p className={`text-3xl font-bold mt-2 ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>{value}</p>
        </div>
        {icon && <div className="text-5xl opacity-30">{icon}</div>}
      </div>
    </div>
  );
};

export default StatCard;
