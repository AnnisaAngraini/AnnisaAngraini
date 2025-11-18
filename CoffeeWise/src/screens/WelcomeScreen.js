import React, { useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Animated,
  Dimensions,
} from 'react-native';
import { COLORS } from '../constants/colors';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);
  
  return (
    <View style={styles.container}>
      {/* Latte Art Background */}
      <View style={styles.latteArtContainer}>
        <Animated.View 
          style={[
            styles.latteCircle,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            }
          ]}
        />
        <Animated.View 
          style={[
            styles.latteCircleInner,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            }
          ]}
        />
      </View>
      
      <Animated.View 
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }
        ]}
      >
        <Text style={styles.logo}>CoffeeWise</Text>
        <Text style={styles.subtitle}>Smart Coffee Health Assistant</Text>
        
        <View style={styles.taglineContainer}>
          <Text style={styles.tagline}>Wake Up, Glow Up —</Text>
          <Text style={styles.tagline}>With CoffeeWise</Text>
        </View>
        
        <Text style={styles.description}>
          Pantau konsumsi kafein Anda untuk kesehatan yang lebih baik
        </Text>
        
        <TouchableOpacity 
          style={styles.button}
          onPress={() => navigation.replace('Main')}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.beigeFoam,
    justifyContent: 'center',
    alignItems: 'center',
  },
  latteArtContainer: {
    position: 'absolute',
    top: height * 0.15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  latteCircle: {
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: COLORS.latteBrown,
    opacity: 0.3,
  },
  latteCircleInner: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: COLORS.coksu,
    opacity: 0.4,
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 30,
    zIndex: 10,
  },
  logo: {
    fontSize: 48,
    fontWeight: 'bold',
    color: COLORS.coffeeDark,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.coksu,
    marginBottom: 40,
  },
  taglineContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  tagline: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.coffeeDark,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: COLORS.coksu,
    textAlign: 'center',
    marginBottom: 50,
    lineHeight: 20,
  },
  button: {
    backgroundColor: COLORS.coffeeDark,
    paddingHorizontal: 60,
    paddingVertical: 18,
    borderRadius: 30,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default WelcomeScreen;
