import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { COLORS } from '../constants/colors';
import { storageService } from '../utils/storage';
import { getWeeklyStats, calculateDailyCaffeine } from '../utils/calculations';

const ProfileScreen = () => {
  const [profile, setProfile] = useState({
    name: 'Coffee Lover',
    email: 'user@coffeewise.com',
  });
  const [isEditing, setIsEditing] = useState(false);
  const [weeklyStats, setWeeklyStats] = useState({
    totalCups: 0,
    totalCaffeine: 0,
    averageDaily: 0,
  });
  
  useEffect(() => {
    loadProfile();
    loadStats();
  }, []);
  
  const loadProfile = async () => {
    const userProfile = await storageService.getUserProfile();
    setProfile(userProfile);
  };
  
  const loadStats = async () => {
    const logs = await storageService.getCoffeeLogs();
    const weeklyData = getWeeklyStats(logs);
    
    const totalCaffeine = weeklyData.reduce((sum, day) => sum + day.caffeine, 0);
    const weeklyLogs = logs.filter(log => {
      const logDate = new Date(log.timestamp);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return logDate >= weekAgo;
    });
    
    setWeeklyStats({
      totalCups: weeklyLogs.length,
      totalCaffeine,
      averageDaily: Math.round(totalCaffeine / 7),
    });
  };
  
  const handleSave = async () => {
    try {
      await storageService.saveUserProfile(profile);
      setIsEditing(false);
      Alert.alert('Berhasil', 'Profil telah diperbarui');
    } catch (error) {
      Alert.alert('Error', 'Gagal menyimpan profil');
    }
  };
  
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Profil</Text>
        <Text style={styles.subtitle}>Informasi akun Anda</Text>
      </View>
      
      {/* Profile Card */}
      <View style={styles.profileCard}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {profile.name.charAt(0).toUpperCase()}
            </Text>
          </View>
        </View>
        
        {isEditing ? (
          <View style={styles.editForm}>
            <TextInput
              style={styles.input}
              value={profile.name}
              onChangeText={(value) => setProfile({...profile, name: value})}
              placeholder="Nama"
            />
            <TextInput
              style={styles.input}
              value={profile.email}
              onChangeText={(value) => setProfile({...profile, email: value})}
              placeholder="Email"
              keyboardType="email-address"
            />
            <View style={styles.buttonRow}>
              <TouchableOpacity 
                style={[styles.button, styles.cancelButton]}
                onPress={() => {
                  setIsEditing(false);
                  loadProfile();
                }}
              >
                <Text style={styles.cancelButtonText}>Batal</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.button, styles.saveButton]}
                onPress={handleSave}
              >
                <Text style={styles.saveButtonText}>Simpan</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{profile.name}</Text>
            <Text style={styles.profileEmail}>{profile.email}</Text>
            <TouchableOpacity 
              style={styles.editButton}
              onPress={() => setIsEditing(true)}
            >
              <Text style={styles.editButtonText}>Edit Profil</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
      
      {/* Weekly Statistics */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Statistik Mingguan</Text>
        
        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <Text style={styles.statIcon}>☕</Text>
            <Text style={styles.statValue}>{weeklyStats.totalCups}</Text>
            <Text style={styles.statLabel}>Total Cangkir</Text>
          </View>
          
          <View style={styles.statBox}>
            <Text style={styles.statIcon}>⚡</Text>
            <Text style={styles.statValue}>{weeklyStats.totalCaffeine}</Text>
            <Text style={styles.statLabel}>Total Kafein (mg)</Text>
          </View>
        </View>
        
        <View style={styles.averageBox}>
          <Text style={styles.averageLabel}>Rata-rata Harian</Text>
          <Text style={styles.averageValue}>{weeklyStats.averageDaily} mg</Text>
        </View>
      </View>
      
      {/* Achievements */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Pencapaian</Text>
        
        <View style={styles.achievementItem}>
          <Text style={styles.achievementIcon}>🏆</Text>
          <View style={styles.achievementInfo}>
            <Text style={styles.achievementTitle}>Coffee Enthusiast</Text>
            <Text style={styles.achievementDesc}>Mencatat 10+ cangkir kopi</Text>
          </View>
          <Text style={styles.achievementCheck}>✓</Text>
        </View>
        
        <View style={styles.achievementItem}>
          <Text style={styles.achievementIcon}>🎯</Text>
          <View style={styles.achievementInfo}>
            <Text style={styles.achievementTitle}>Healthy Balance</Text>
            <Text style={styles.achievementDesc}>Menjaga batas kafein 7 hari berturut</Text>
          </View>
          <Text style={styles.achievementCheck}>✓</Text>
        </View>
        
        <View style={[styles.achievementItem, styles.achievementLocked]}>
          <Text style={styles.achievementIcon}>⭐</Text>
          <View style={styles.achievementInfo}>
            <Text style={styles.achievementTitle}>Coffee Master</Text>
            <Text style={styles.achievementDesc}>Mencoba semua jenis kopi</Text>
          </View>
          <Text style={styles.achievementLock}>🔒</Text>
        </View>
      </View>
      
      {/* About */}
      <View style={styles.aboutCard}>
        <Text style={styles.aboutTitle}>Tentang CoffeeWise</Text>
        <Text style={styles.aboutText}>
          CoffeeWise adalah asisten kesehatan kopi pintar yang membantu Anda memantau konsumsi kafein untuk gaya hidup yang lebih sehat.
        </Text>
        <Text style={styles.version}>Versi 1.0.0</Text>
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
  profileCard: {
    backgroundColor: COLORS.white,
    margin: 15,
    padding: 25,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  avatarContainer: {
    marginBottom: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.coksu,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  profileInfo: {
    alignItems: 'center',
    width: '100%',
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.coffeeDark,
    marginBottom: 5,
  },
  profileEmail: {
    fontSize: 14,
    color: COLORS.coksu,
    marginBottom: 20,
  },
  editButton: {
    backgroundColor: COLORS.coffeeDark,
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 20,
  },
  editButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
  },
  editForm: {
    width: '100%',
  },
  input: {
    backgroundColor: COLORS.lightBeige,
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    color: COLORS.coffeeDark,
    marginBottom: 15,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  button: {
    flex: 1,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: COLORS.lightBeige,
  },
  cancelButtonText: {
    color: COLORS.coffeeDark,
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: COLORS.coffeeDark,
  },
  saveButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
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
    gap: 15,
    marginBottom: 15,
  },
  statBox: {
    flex: 1,
    backgroundColor: COLORS.lightBeige,
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.coffeeDark,
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 11,
    color: COLORS.coksu,
    textAlign: 'center',
  },
  averageBox: {
    backgroundColor: COLORS.coffeeDark,
    padding: 15,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  averageLabel: {
    fontSize: 16,
    color: COLORS.white,
    fontWeight: '600',
  },
  averageValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  achievementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: COLORS.lightBeige,
    borderRadius: 15,
    marginBottom: 10,
  },
  achievementLocked: {
    opacity: 0.5,
  },
  achievementIcon: {
    fontSize: 32,
    marginRight: 15,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.coffeeDark,
    marginBottom: 3,
  },
  achievementDesc: {
    fontSize: 12,
    color: COLORS.coksu,
  },
  achievementCheck: {
    fontSize: 24,
    color: COLORS.green,
  },
  achievementLock: {
    fontSize: 20,
  },
  aboutCard: {
    backgroundColor: COLORS.beigeFoam,
    margin: 15,
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
  },
  aboutTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.coffeeDark,
    marginBottom: 10,
  },
  aboutText: {
    fontSize: 14,
    color: COLORS.coksu,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 10,
  },
  version: {
    fontSize: 12,
    color: COLORS.coksu,
    fontStyle: 'italic',
  },
});

export default ProfileScreen;
