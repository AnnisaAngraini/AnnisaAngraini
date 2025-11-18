import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { COLORS } from '../constants/colors';

const ProgressBar = ({ current, max, color, showLabel = true }) => {
  const animatedWidth = useRef(new Animated.Value(0)).current;
  
  const percentage = Math.min((current / max) * 100, 100);
  
  useEffect(() => {
    Animated.timing(animatedWidth, {
      toValue: percentage,
      duration: 800,
      useNativeDriver: false,
    }).start();
  }, [percentage]);
  
  const widthInterpolated = animatedWidth.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });
  
  return (
    <View style={styles.container}>
      <View style={styles.barBackground}>
        <Animated.View 
          style={[
            styles.barFill, 
            { 
              width: widthInterpolated,
              backgroundColor: color || COLORS.coksu,
            }
          ]} 
        />
      </View>
      {showLabel && (
        <Text style={styles.label}>
          {Math.round(percentage)}%
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  barBackground: {
    flex: 1,
    height: 12,
    backgroundColor: COLORS.lightBeige,
    borderRadius: 6,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.coffeeDark,
    minWidth: 45,
  },
});

export default ProgressBar;
