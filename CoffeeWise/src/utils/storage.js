import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  COFFEE_LOGS: '@coffee_logs',
  USER_SETTINGS: '@user_settings',
  USER_PROFILE: '@user_profile',
};

export const storageService = {
  // Coffee Logs
  async getCoffeeLogs() {
    try {
      const logs = await AsyncStorage.getItem(KEYS.COFFEE_LOGS);
      return logs ? JSON.parse(logs) : [];
    } catch (error) {
      console.error('Error getting coffee logs:', error);
      return [];
    }
  },

  async addCoffeeLog(log) {
    try {
      const logs = await this.getCoffeeLogs();
      const newLog = {
        ...log,
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
      };
      logs.push(newLog);
      await AsyncStorage.setItem(KEYS.COFFEE_LOGS, JSON.stringify(logs));
      return newLog;
    } catch (error) {
      console.error('Error adding coffee log:', error);
      throw error;
    }
  },

  async clearOldLogs(daysToKeep = 7) {
    try {
      const logs = await this.getCoffeeLogs();
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);
      
      const filteredLogs = logs.filter(log => 
        new Date(log.timestamp) > cutoffDate
      );
      
      await AsyncStorage.setItem(KEYS.COFFEE_LOGS, JSON.stringify(filteredLogs));
    } catch (error) {
      console.error('Error clearing old logs:', error);
    }
  },

  // User Settings
  async getUserSettings() {
    try {
      const settings = await AsyncStorage.getItem(KEYS.USER_SETTINGS);
      return settings ? JSON.parse(settings) : {
        dailyCaffeineLimit: 400,
        targetSleepTime: '22:00',
        caffeineSensitivity: 'Normal',
        defaultCoffeeType: 'Latte',
        defaultCupSize: 250,
      };
    } catch (error) {
      console.error('Error getting user settings:', error);
      return null;
    }
  },

  async saveUserSettings(settings) {
    try {
      await AsyncStorage.setItem(KEYS.USER_SETTINGS, JSON.stringify(settings));
    } catch (error) {
      console.error('Error saving user settings:', error);
      throw error;
    }
  },

  // User Profile
  async getUserProfile() {
    try {
      const profile = await AsyncStorage.getItem(KEYS.USER_PROFILE);
      return profile ? JSON.parse(profile) : {
        name: 'Coffee Lover',
        email: 'user@coffeewise.com',
        avatar: null,
      };
    } catch (error) {
      console.error('Error getting user profile:', error);
      return null;
    }
  },

  async saveUserProfile(profile) {
    try {
      await AsyncStorage.setItem(KEYS.USER_PROFILE, JSON.stringify(profile));
    } catch (error) {
      console.error('Error saving user profile:', error);
      throw error;
    }
  },
};
