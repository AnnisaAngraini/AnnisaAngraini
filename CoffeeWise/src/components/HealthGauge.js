import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { COLORS } from '../constants/colors';

const HealthGauge = ({ score }) => {
  const animatedScore = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    Animated.timing(animatedScore, {
      toValue: score,
      duration: 1000,
      useNativeDriver: false,
    }).start();
  }, [score]);
  
  const getColor = () => {
    if (score >= 80) return COLORS.green;
    if (score >= 60) return COLORS.yellow;
    return COLORS.red;
  };
  
  const getLabel = () => {
    if (score >= 80) return 'Sehat';
    if (score >= 60) return 'Cukup';
    return 'Perhatian';
  };
  
  return (
    <View style={styles.container}>
      <View style={styles.gaugeContainer}>
        <View style={[styles.gaugeFill, { width: `${score}%`, backgroundColor: getColor() }]} />
      </View>
      <View style={styles.scoreContainer}>
        <Text style={styles.scoreText}>{Math.round(score)}</Text>
        <Text style={styles.labelText}>{getLabel()}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 20,
  },
  gaugeContainer: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: COLORS.lightBeige,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  gaugeFill: {
    position: 'absolute',
    left: 0,
    top: 0,
    height: '100%',
    borderRadius: 100,
  },
  scoreContainer: {
    position: 'absolute',
    alignItems: 'center',
  },
  scoreText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: COLORS.coffeeDark,
  },
  labelText: {
    fontSize: 16,
    color: COLORS.coffeeDark,
    marginTop: 5,
  },
});

export default HealthGauge;
