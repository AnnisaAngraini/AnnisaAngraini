import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView,
} from 'react-native';
import { COLORS } from '../constants/colors';
import { storageService } from '../utils/storage';
import { 
  getWeeklyStats, 
  calculateDailyCaffeine,
  getInsomniaRisk,
} from '../utils/calculations';
import WeeklyChart from '../components/WeeklyChart';

const ScoreScreen = () => {
  const [weeklyData, setWeeklyData] = useState([]);
  const [stats, setStats] = useState({
    average: 0,
    highest: { day: '', value: 0 },
    insomniaRisk: 'Rendah',
  });
  
  useEffect(() => {
    loadWeeklyData();
  }, []);
  
  const loadWeeklyData = async () => {
    try {
      const logs = await storageService.getCoffeeLogs();
      const weeklyStats = getWeeklyStats(logs);
      
      setWeeklyData(weeklyStats);
      
      // Calculate statistics
      const caffeineValues = weeklyStats.map(d => d.caffeine);
      const average = caffeineValues.reduce((a, b) => a + b, 0) / caffeineValues.length;
      
      const highestDay = weeklyStats.reduce((max, day) => 
        day.caffeine > max.caffeine ? day : max
      , weeklyStats[0]);
      
      const currentHour = new Date().getHours();
      const todayCaffeine = weeklyStats[weeklyStats.length - 1]?.caffeine || 0;
      const risk = getInsomniaRisk(todayCaffeine, currentHour);
      
      setStats({
        average: Math.round(average),
        highest: { day: highestDay.day, value: highestDay.caffeine },
        insomniaRisk: risk,
      });
    } catch (error) {
      console.error('Error loading weekly data:', error);
    }
  };
  
  const getRiskColor = (risk) => {
    switch (risk) {
      case 'Tinggi': return COLORS.red;
      case 'Sedang': return COLORS.yellow;
      default: return COLORS.green;
    }
  };
  
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Skor Mingguan</Text>
        <Text style={styles.subtitle}>Analisis konsumsi kopi 7 hari terakhir</Text>
      </View>
      
      {/* Weekly Chart */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Grafik Konsumsi Mingguan</Text>
        <WeeklyChart data={weeklyData} />
      </View>
      
      {/* Statistics Cards */}
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Text style={styles.statIcon}>📊</Text>
          <Text style={styles.statValue}>{stats.average} mg</Text>
          <Text style={styles.statLabel}>Rata-rata Harian</Text>
        </View>
        
        <View style={styles.statCard}>
          <Text style={styles.statIcon}>📈</Text>
          <Text style={styles.statValue}>{stats.highest.value} mg</Text>
          <Text style={styles.statLabel}>Tertinggi ({stats.highest.day})</Text>
        </View>
      </View>
      
      {/* Analysis Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Analisis Kesehatan</Text>
        
        <View style={styles.analysisItem}>
          <View style={styles.analysisHeader}>
            <Text style={styles.analysisLabel}>Risiko Insomnia</Text>
            <View style={[styles.riskBadge, { backgroundColor: getRiskColor(stats.insomniaRisk) }]}>
              <Text style={styles.riskText}>{stats.insomniaRisk}</Text>
            </View>
          </View>
          <Text style={styles.analysisDescription}>
            {stats.insomniaRisk === 'Tinggi' 
              ? 'Konsumsi kafein Anda cukup tinggi dan dapat mengganggu tidur. Pertimbangkan untuk mengurangi konsumsi di sore hari.'
              : stats.insomniaRisk === 'Sedang'
              ? 'Konsumsi kafein Anda moderat. Hindari minum kopi setelah jam 4 sore.'
              : 'Konsumsi kafein Anda dalam batas aman dan tidak akan mengganggu tidur.'}
          </Text>
        </View>
        
        <View style={styles.analysisItem}>
          <Text style={styles.analysisLabel}>Rekomendasi</Text>
          <Text style={styles.analysisDescription}>
            {stats.average > 300 
              ? '• Kurangi konsumsi kafein harian\n• Ganti dengan kopi decaf di sore hari\n• Perbanyak minum air putih'
              : stats.average > 200
              ? '• Pertahankan konsumsi saat ini\n• Hindari kopi setelah jam 4 sore\n• Monitor efek pada tidur Anda'
              : '• Konsumsi Anda sudah ideal\n• Tetap jaga pola konsumsi\n• Nikmati kopi dengan bijak'}
          </Text>
        </View>
      </View>
      
      <View style={{ height: 30 }} />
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
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.coffeeDark,
    marginBottom: 15,
  },
  statsGrid: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    gap: 15,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statIcon: {
    fontSize: 32,
    marginBottom: 10,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.coffeeDark,
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.coksu,
    textAlign: 'center',
  },
  analysisItem: {
    marginBottom: 20,
  },
  analysisHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  analysisLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.coffeeDark,
  },
  riskBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  riskText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  analysisDescription: {
    fontSize: 14,
    color: COLORS.coksu,
    lineHeight: 20,
  },
});

export default ScoreScreen;
