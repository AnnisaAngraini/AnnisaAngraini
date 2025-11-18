import { CAFFEINE_LIMITS } from '../constants/coffeeData';

export const calculateCaffeine = (coffeeType, volumeMl) => {
  return Math.round(coffeeType.caffeinePerMl * volumeMl);
};

export const getTodayLogs = (logs) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  return logs.filter(log => {
    const logDate = new Date(log.timestamp);
    logDate.setHours(0, 0, 0, 0);
    return logDate.getTime() === today.getTime();
  });
};

export const getWeeklyLogs = (logs) => {
  const today = new Date();
  const weekAgo = new Date(today);
  weekAgo.setDate(weekAgo.getDate() - 6);
  weekAgo.setHours(0, 0, 0, 0);
  
  return logs.filter(log => {
    const logDate = new Date(log.timestamp);
    return logDate >= weekAgo;
  });
};

export const calculateDailyCaffeine = (logs) => {
  return logs.reduce((total, log) => total + log.caffeine, 0);
};

export const calculateHealthScore = (dailyCaffeine, limit) => {
  if (dailyCaffeine === 0) return 100;
  
  const percentage = (dailyCaffeine / limit) * 100;
  
  if (percentage <= 50) return 100;
  if (percentage <= 75) return 80;
  if (percentage <= 100) return 60;
  if (percentage <= 125) return 40;
  return 20;
};

export const getCaffeineLevel = (caffeine) => {
  if (caffeine <= CAFFEINE_LIMITS.safe) return 'safe';
  if (caffeine <= CAFFEINE_LIMITS.moderate) return 'moderate';
  return 'high';
};

export const getCaffeineLevelColor = (caffeine) => {
  const level = getCaffeineLevel(caffeine);
  switch (level) {
    case 'safe': return '#7FB069';
    case 'moderate': return '#F4A259';
    case 'high': return '#E76F51';
    default: return '#7FB069';
  }
};

export const getWeeklyStats = (logs) => {
  const weeklyLogs = getWeeklyLogs(logs);
  
  const dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  const today = new Date();
  
  const stats = [];
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    date.setHours(0, 0, 0, 0);
    
    const dayLogs = weeklyLogs.filter(log => {
      const logDate = new Date(log.timestamp);
      logDate.setHours(0, 0, 0, 0);
      return logDate.getTime() === date.getTime();
    });
    
    const caffeine = calculateDailyCaffeine(dayLogs);
    const dayIndex = date.getDay();
    
    stats.push({
      day: dayNames[dayIndex],
      caffeine,
      date: date.toISOString(),
    });
  }
  
  return stats;
};

export const getInsomniaRisk = (dailyCaffeine, currentHour) => {
  if (dailyCaffeine > 300 && currentHour >= 14) {
    return 'Tinggi';
  } else if (dailyCaffeine > 200 && currentHour >= 16) {
    return 'Sedang';
  }
  return 'Rendah';
};
