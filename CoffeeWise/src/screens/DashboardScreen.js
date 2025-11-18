import React, { useState, useEffect, useCallback } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { COLORS } from '../constants/colors';
import { storageService } from '../utils/storage';
import { 
  getTodayLogs, 
  calculateDailyCaffeine, 
  calculateHealthScore,
  getCaffeineLevelColor,
} from '../utils/calculations';
import ProgressBar from '../components/ProgressBar';
import HealthGauge from '../components/HealthGauge';

const DashboardScreen = ({ navigation }) => {
  const [todayCaffeine, setTodayCaffeine] = useState(0);
  const [healthScore, setHealthScore] = useState(100);
  const [settings, setSettings] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [todayCount, setTodayCount] = useState(0);
  
  const loadData = async () => {
    try {
      const logs = await storageService.getCoffeeLogs();
      const userSettings = await storageService.getUserSettings();
      
      const todayLogs = getTodayLogs(logs);
      const caffeine = calculateDailyCaffeine(todayLogs);
      const score = calculateHealthScore(caffeine, userSettings.dailyCaffeineLimit);
      
      setTodayCaffeine(caffeine);
      setHealthScore(score);
      setSettings(userSettings);
      setTodayCount(todayLogs.length);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    }
  };
  
  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );
  
  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };
  
  if (!settings) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }
  
  const caffeineColor = getCaffeineLevelColor(todayCaffeine);
  const percentage = (todayCaffeine / settings.dailyCaffeineLimit) * 100;
  
  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.header}>
        <Text style={styles.title}>CoffeeWise Dashboard</Text>
        <Text style={styles.subtitle}>Pantau Kesehatan Kafein Anda</Text>
      </View>
      
      {/* Daily Caffeine Card */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Asupan Kafein Hari Ini</Text>
          <Text style={styles.cardIcon}>☕</Text>
        </View>
        
        <View style={styles.caffeineDisplay}>
          <Text style={styles.caffeineValue}>{todayCaffeine}</Text>
          <Text style={styles.caffeineUnit}>mg</Text>
        </View>
        
        <Text style={styles.caffeineSubtext}>
          Batas Aman: {settings.dailyCaffeineLimit} mg
        </Text>
        
        <View style={styles.progressContainer}>
          <ProgressBar 
            current={todayCaffeine} 
            max={settings.dailyCaffeineLimit}
            color={caffeineColor}
          />
        </View>
        
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{todayCount}</Text>
            <Text style={styles.statLabel}>Cangkir</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{Math.round(percentage)}%</Text>
            <Text style={styles.statLabel}>dari Batas</Text>
          </View>
        </View>
      </View>
      
      {/* Health Score Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Skor Kesehatan Kopi Hari Ini</Text>
        <HealthGauge score={healthScore} />
        
        {healthScore < 60 && (
          <View style={styles.warningBox}>
            <Text style={styles.warningText}>
              ⚠️ Anda berada di zona Waspada! Pertimbangkan untuk mengurangi konsumsi kafein.
            </Text>
          </View>
        )}
      </View>
      
      {/* Quick Actions */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => navigation.navigate('AddCoffee')}
        >
          <Text style={styles.actionIcon}>➕</Text>
          <Text style={styles.actionText}>Tambah Kopi</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => navigation.navigate('Score')}
        >
          <Text style={styles.actionIcon}>📊</Text>
          <Text style={styles.actionText}>Lihat Statistik</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.lightBeige,
  },
  header: {
    backgroundColor: COLORS.beigeFoam,
    padding: 25,
    paddingTop: 50,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.coffeeDark,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.coksu,
  },
  card: {
    backgroundColor: COLORS.white,
    margin: 15,
    padding: 20,
    borderRadius: 20,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.coffeeDark,
  },
  cardIcon: {
    fontSize: 24,
  },
  caffeineDisplay: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'center',
    marginVertical: 10,
  },
  caffeineValue: {
    fontSize: 56,
    fontWeight: 'bold',
    color: COLORS.coffeeDark,
  },
  caffeineUnit: {
    fontSize: 24,
    color: COLORS.coksu,
    marginLeft: 5,
  },
  caffeineSubtext: {
    textAlign: 'center',
    color: COLORS.coksu,
    fontSize: 14,
    marginBottom: 15,
  },
  progressContainer: {
    marginVertical: 15,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightBeige,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.coffeeDark,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.coksu,
    marginTop: 5,
  },
  warningBox: {
    backgroundColor: '#FFF3E0',
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },
  warningText: {
    color: '#E65100',
    fontSize: 14,
    textAlign: 'center',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 15,
    marginBottom: 20,
  },
  actionButton: {
    backgroundColor: COLORS.coffeeDark,
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 15,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
  },
  actionIcon: {
    fontSize: 24,
    marginBottom: 5,
  },
  actionText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
  },
});

export default DashboardScreen;
