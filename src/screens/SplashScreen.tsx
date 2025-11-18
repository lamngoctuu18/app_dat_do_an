import React, { useEffect } from 'react';
import { View, Text, Animated, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.5);

  useEffect(() => {
    // Start animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 100,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <LinearGradient
      colors={['#FF6B6B', '#FFD93D']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
    >
      <Animated.View
        style={{
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }],
          alignItems: 'center',
        }}
      >
        {/* Logo Placeholder */}
        <View style={{
          width: 128,
          height: 128,
          backgroundColor: '#fff',
          borderRadius: 64,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 32,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 8,
        }}>
          <Text style={{ fontSize: 48 }}>🍕</Text>
        </View>

        <Text style={{
          color: '#fff',
          fontSize: 32,
          fontWeight: 'bold',
          marginBottom: 16,
          textAlign: 'center',
        }}>
          FoodieExpress
        </Text>
        <Text style={{
          color: '#fff',
          fontSize: 18,
          fontWeight: '500',
          opacity: 0.9,
          textAlign: 'center',
        }}>
          Đồ ăn ngon, giao hàng nhanh!
        </Text>
      </Animated.View>

      {/* Loading indicator */}
      <View style={{
        position: 'absolute',
        bottom: 80,
        alignItems: 'center',
      }}>
        <Animated.View
          style={{
            opacity: fadeAnim,
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          {[0, 1, 2].map((index) => (
            <View
              key={index}
              style={{
                width: 12,
                height: 12,
                backgroundColor: '#fff',
                borderRadius: 6,
                marginHorizontal: 4,
              }}
            />
          ))}
        </Animated.View>
      </View>
    </LinearGradient>
  );
}