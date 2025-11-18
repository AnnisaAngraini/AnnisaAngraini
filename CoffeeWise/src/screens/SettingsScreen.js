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
import { Picker } from '@react-native-picker/picker';
import Slider from '@react-native-community/slider';
import { COLORS } from '../constants/colors';
import { COFFEE_TYPES } from '../constants/coffeeData';
import { storageService } from '../utils/storage';

const SettingsScreen = () => {
  const [settings, setSettings] = useState({
    dailyCaffeineLimit: 400,
    targetSleepTime: '22:00',
    caffeineSensitivity: 'Normal',
    defaultCoffeeType: 'Latte',
    defaultCupSize: 250,
  });
  
  useEffect(() => {
    loadSettings();
  }, []);
  
  const loadSettings = async () => {
    const userSettings = await storageService.getUserSettings();
    setSettings(userSettings);
  };
  
  const handleSave = async () => {
    try {
      await storageService.saveUserSettings(settings);
      Alert.alert('Berhasil', 'Pengaturan telah disimpan');
    } catch (error) {
      Alert.alert('Error', 'Gagal menyimpan pengaturan');
    }
  };
  
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Pengaturan</Text>
        <Text style={styles.subtitle}>Sesuaikan preferensi Anda</Text>
      </View>
      
      {/* Caffeine Limit */}
      <View style={styles.card}>
        <Text style={styles.label}>Batas Kafein Harian</Text>
        <View style={styles.valueDisplay}>
          <Text style={styles.valueText}>{settings.dailyCaffeineLimit}</Text>
          <Text style={styles.unitText}>mg</Text>
        </View>
        <Slider
          style={styles.slider}
          minimumValue={200}
          maximumValue={600}
          step={50}
          value={settings.dailyCaffeineLimit}
          onValueChange={(value) => setSettings({...settings, dailyCaffeineLimit: value})}
          minimumTrackTintColor={COLORS.coksu}
          maximumTrackTintColor={COLORS.lightBeige}
          thumbTintColor={COLORS.coffeeDark}
        />
        <View style={styles.sliderLabels}>
          <Text style={styles.sliderLabel}>200mg</Text>
          <Text style={styles.sliderLabel}>600mg</Text>
        </View>
        <Text style={styles.hint}>Rekomendasi: 400mg per hari</Text>
      </View>
      
      {/* Target Sleep Time */}
      <View style={styles.card}>
        <Text style={styles.label}>Target Jam Tidur</Text>
        <TextInput
          style={styles.input}
          value={settings.targetSleepTime}
          onChangeText={(value) => setSettings({...settings, targetSleepTime: value})}
          placeholder="22:00"
          keyboardType="numbers-and-punctuation"
        />
        <Text style={styles.hint}>Format: HH:MM (24 jam)</Text>
      </View>
      
      {/* Caffeine Sensitivity */}
      <View style={styles.card}>
        <Text style={styles.label}>Sensitivitas Kafein</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={settings.caffeineSensitivity}
            onValueChange={(value) => setSettings({...settings, caffeineSensitivity: value})}
            style={styles.picker}
          >
            <Picker.Item label="Rendah" value="Rendah" />
            <Picker.Item label="Normal" value="Normal" />
            <Picker.Item label="Tinggi" value="Tinggi" />
          </Picker>
        </View>
        <Text style={styles.hint}>
          {settings.caffeineSensitivity === 'Tinggi' 
            ? 'Anda mudah terpengaruh kafein'
            : settings.caffeineSensitivity === 'Rendah'
            ? 'Anda tidak mudah terpengaruh kafein'
            : 'Sensitivitas normal terhadap kafein'}
        </Text>
      </View>
      
      {/* Default Coffee Type */}
      <View style={styles.card}>
        <Text style={styles.label}>Jenis Kopi Favorit</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={settings.defaultCoffeeType}
            onValueChange={(value) => setSettings({...settings, defaultCoffeeType: value})}
            style={styles.picker}
          >
            {COFFEE_TYPES.map(coffee => (
              <Picker.Item 
                key={coffee.id} 
                label={`${coffee.icon} ${coffee.name}`} 
                value={coffee.name}
              />
            ))}
          </Picker>
        </View>
      </View>
      
      {/* Default Cup Size */}
      <View style={styles.card}>
        <Text style={styles.label}>Default Ukuran Gelas</Text>
        <View style={styles.valueDisplay}>
          <Text style={styles.valueText}>{settings.defaultCupSize}</Text>
          <Text style={styles.unitText}>ml</Text>
        </View>
        <Slider
          style={styles.slider}
          minimumValue={150}
          maximumValue={500}
          step={10}
          value={settings.defaultCupSize}
          onValueChange={(value) => setSettings({...settings, defaultCupSize: value})}
          minimumTrackTintColor={COLORS.coksu}
          maximumTrackTintColor={COLORS.lightBeige}
          thumbTintColor={COLORS.coffeeDark}
        />
        <View style={styles.sliderLabels}>
          <Text style={styles.sliderLabel}>150ml</Text>
          <Text style={styles.sliderLabel}>500ml</Text>
        </View>
      </View>
      
      {/* Save Button */}
      <TouchableOpacity 
        style={styles.saveButton}
        onPress={handleSave}
      >
        <Text style={styles.saveButtonText}>Simpan Pengaturan</Text>
      </TouchableOpacity>
      
      {/* Info Card */}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>💡 Tips Kesehatan</Text>
        <Text style={styles.infoText}>
          • Batas aman kafein: 400mg/hari{'\n'}
          • Hindari kafein 6 jam sebelum tidur{'\n'}
          • Minum air putih setelah kopi{'\n'}
          • Perhatikan reaksi tubuh Anda
        </Text>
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
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.coffeeDark,
    marginBottom: 15,
  },
  valueDisplay: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'center',
    marginBottom: 10,
  },
  valueText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: COLORS.coffeeDark,
  },
  unitText: {
    fontSize: 18,
    color: COLORS.coksu,
    marginLeft: 5,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  sliderLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  sliderLabel: {
    fontSize: 12,
    color: COLORS.coksu,
  },
  hint: {
    fontSize: 12,
    color: COLORS.coksu,
    marginTop: 10,
    fontStyle: 'italic',
  },
  input: {
    backgroundColor: COLORS.lightBeige,
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    color: COLORS.coffeeDark,
  },
  pickerContainer: {
    backgroundColor: COLORS.lightBeige,
    borderRadius: 10,
    overflow: 'hidden',
  },
  picker: {
    height: 50,
  },
  saveButton: {
    backgroundColor: COLORS.coffeeDark,
    marginHorizontal: 15,
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  saveButtonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  infoCard: {
    backgroundColor: COLORS.beigeFoam,
    margin: 15,
    padding: 20,
    borderRadius: 20,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.coffeeDark,
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: COLORS.coksu,
    lineHeight: 22,
  },
});

export default SettingsScreen;
