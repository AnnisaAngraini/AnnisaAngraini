import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import Slider from '@react-native-community/slider';
import { COLORS } from '../constants/colors';
import { COFFEE_TYPES, TOPPINGS } from '../constants/coffeeData';
import { storageService } from '../utils/storage';
import { calculateCaffeine } from '../utils/calculations';

const AddCoffeeScreen = ({ navigation }) => {
  const [selectedCoffee, setSelectedCoffee] = useState(COFFEE_TYPES[2]); // Latte default
  const [cupSize, setCupSize] = useState(250);
  const [selectedTopping, setSelectedTopping] = useState(TOPPINGS[0]);
  const [calculatedCaffeine, setCalculatedCaffeine] = useState(0);
  const [totalCalories, setTotalCalories] = useState(0);
  
  useEffect(() => {
    const caffeine = calculateCaffeine(selectedCoffee, cupSize);
    setCalculatedCaffeine(caffeine);
    
    // Base calories for coffee (minimal)
    const baseCalories = Math.round(cupSize * 0.02);
    setTotalCalories(baseCalories + selectedTopping.calories);
  }, [selectedCoffee, cupSize, selectedTopping]);
  
  const handleAddCoffee = async () => {
    try {
      const log = {
        coffeeName: selectedCoffee.name,
        caffeine: calculatedCaffeine,
        volume: cupSize,
        topping: selectedTopping.name,
        calories: totalCalories,
      };
      
      await storageService.addCoffeeLog(log);
      
      Alert.alert(
        'Berhasil! ☕',
        `${selectedCoffee.name} (${cupSize}ml) telah ditambahkan.\nKafein: ${calculatedCaffeine}mg`,
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          }
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Gagal menambahkan data kopi');
    }
  };
  
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Tambah Konsumsi Kopi</Text>
        <Text style={styles.subtitle}>Catat kopi yang Anda minum</Text>
      </View>
      
      {/* Coffee Type Selection */}
      <View style={styles.card}>
        <Text style={styles.label}>Jenis Kopi</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={selectedCoffee.id}
            onValueChange={(itemValue) => {
              const coffee = COFFEE_TYPES.find(c => c.id === itemValue);
              setSelectedCoffee(coffee);
            }}
            style={styles.picker}
          >
            {COFFEE_TYPES.map(coffee => (
              <Picker.Item 
                key={coffee.id} 
                label={`${coffee.icon} ${coffee.name}`} 
                value={coffee.id}
              />
            ))}
          </Picker>
        </View>
      </View>
      
      {/* Cup Size Slider */}
      <View style={styles.card}>
        <Text style={styles.label}>Ukuran Gelas</Text>
        <View style={styles.sizeDisplay}>
          <Text style={styles.sizeValue}>{cupSize}</Text>
          <Text style={styles.sizeUnit}>ml</Text>
        </View>
        <Slider
          style={styles.slider}
          minimumValue={150}
          maximumValue={500}
          step={10}
          value={cupSize}
          onValueChange={setCupSize}
          minimumTrackTintColor={COLORS.coksu}
          maximumTrackTintColor={COLORS.lightBeige}
          thumbTintColor={COLORS.coffeeDark}
        />
        <View style={styles.sliderLabels}>
          <Text style={styles.sliderLabel}>150ml</Text>
          <Text style={styles.sliderLabel}>500ml</Text>
        </View>
      </View>
      
      {/* Topping Selection */}
      <View style={styles.card}>
        <Text style={styles.label}>Tambahan</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={selectedTopping.id}
            onValueChange={(itemValue) => {
              const topping = TOPPINGS.find(t => t.id === itemValue);
              setSelectedTopping(topping);
            }}
            style={styles.picker}
          >
            {TOPPINGS.map(topping => (
              <Picker.Item 
                key={topping.id} 
                label={`${topping.name} (+${topping.calories} kal)`} 
                value={topping.id}
              />
            ))}
          </Picker>
        </View>
      </View>
      
      {/* Calculation Result */}
      <View style={styles.resultCard}>
        <Text style={styles.resultTitle}>Ringkasan</Text>
        
        <View style={styles.resultRow}>
          <Text style={styles.resultLabel}>Kafein:</Text>
          <Text style={styles.resultValue}>{calculatedCaffeine} mg</Text>
        </View>
        
        <View style={styles.resultRow}>
          <Text style={styles.resultLabel}>Kalori:</Text>
          <Text style={styles.resultValue}>{totalCalories} kal</Text>
        </View>
        
        <View style={styles.resultRow}>
          <Text style={styles.resultLabel}>Volume:</Text>
          <Text style={styles.resultValue}>{cupSize} ml</Text>
        </View>
      </View>
      
      {/* Add Button */}
      <TouchableOpacity 
        style={styles.addButton}
        onPress={handleAddCoffee}
      >
        <Text style={styles.addButtonText}>Tambahkan ☕</Text>
      </TouchableOpacity>
      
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
    marginBottom: 10,
  },
  pickerContainer: {
    backgroundColor: COLORS.lightBeige,
    borderRadius: 10,
    overflow: 'hidden',
  },
  picker: {
    height: 50,
  },
  sizeDisplay: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'center',
    marginVertical: 10,
  },
  sizeValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: COLORS.coffeeDark,
  },
  sizeUnit: {
    fontSize: 20,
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
  resultCard: {
    backgroundColor: COLORS.coffeeDark,
    margin: 15,
    padding: 20,
    borderRadius: 20,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: 15,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 8,
  },
  resultLabel: {
    fontSize: 16,
    color: COLORS.beigeFoam,
  },
  resultValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  addButton: {
    backgroundColor: COLORS.coksu,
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
  addButtonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default AddCoffeeScreen;
