import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { COLORS } from '../constants/colors';

const WeeklyChart = ({ data }) => {
  const maxCaffeine = Math.max(...data.map(d => d.caffeine), 400);
  const chartHeight = 200;
  
  return (
    <View style={styles.container}>
      <View style={styles.chartContainer}>
        {data.map((item, index) => {
          const barHeight = (item.caffeine / maxCaffeine) * chartHeight;
          const barColor = item.caffeine > 300 ? COLORS.red : 
                          item.caffeine > 200 ? COLORS.yellow : 
                          COLORS.green;
          
          return (
            <View key={index} style={styles.barContainer}>
              <View style={styles.barWrapper}>
                <View 
                  style={[
                    styles.bar, 
                    { 
                      height: barHeight || 5,
                      backgroundColor: barColor,
                    }
                  ]} 
                />
              </View>
              <Text style={styles.dayLabel}>{item.day}</Text>
              <Text style={styles.valueLabel}>{item.caffeine}mg</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 250,
    paddingBottom: 40,
  },
  barContainer: {
    alignItems: 'center',
    flex: 1,
  },
  barWrapper: {
    height: 200,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  bar: {
    width: 30,
    borderRadius: 8,
    minHeight: 5,
  },
  dayLabel: {
    fontSize: 12,
    color: COLORS.coffeeDark,
    marginTop: 8,
    fontWeight: '600',
  },
  valueLabel: {
    fontSize: 10,
    color: COLORS.coksu,
    marginTop: 2,
  },
});

export default WeeklyChart;
