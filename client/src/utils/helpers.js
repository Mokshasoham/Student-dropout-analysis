// Utility functions for data formatting and calculations

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const calculateDropoutRate = (totalDropouts, totalStudents) => {
  if (totalStudents === 0) return 0;
  return ((totalDropouts / totalStudents) * 100).toFixed(2);
};

export const groupBy = (array, key) => {
  return array.reduce((result, item) => {
    const group = item[key];
    if (!result[group]) {
      result[group] = [];
    }
    result[group].push(item);
    return result;
  }, {});
};

export const sortByValue = (array, key = 'count', order = 'desc') => {
  return [...array].sort((a, b) => {
    if (order === 'desc') {
      return b[key] - a[key];
    }
    return a[key] - b[key];
  });
};

export const getTopN = (array, n, key = 'count') => {
  return sortByValue(array, key, 'desc').slice(0, n);
};

export const calculatePercentage = (value, total) => {
  if (total === 0) return 0;
  return ((value / total) * 100).toFixed(2);
};
