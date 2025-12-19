import React, { useContext } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ThemeContext } from '../context/ThemeContext';

const LineChartComponent = ({ data, dataKey, xAxisKey, title }) => {
  const { theme } = useContext(ThemeContext);
  const isDark = theme === 'dark';
  
  return (
    <div className={`w-full h-80 p-4 ${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow`}>
      <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>{title}</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#e5e7eb'} />
          <XAxis dataKey={xAxisKey} stroke={isDark ? '#9ca3af' : '#6b7280'} />
          <YAxis stroke={isDark ? '#9ca3af' : '#6b7280'} />
          <Tooltip 
            contentStyle={{
              backgroundColor: isDark ? '#1f2937' : '#ffffff',
              border: `1px solid ${isDark ? '#4b5563' : '#e5e7eb'}`,
              borderRadius: '6px',
              color: isDark ? '#f3f4f6' : '#000'
            }}
            cursor={{ stroke: isDark ? '#4b5563' : '#e5e7eb' }}
          />
          <Legend wrapperStyle={{ color: isDark ? '#d1d5db' : '#374151' }} />
          <Line type="monotone" dataKey={dataKey} stroke={isDark ? '#60a5fa' : '#3b82f6'} dot={{ r: 4, fill: isDark ? '#60a5fa' : '#3b82f6' }} strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LineChartComponent;
