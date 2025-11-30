import React, { useState, useEffect, useRef } from 'react';
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Animated } from 'react-native';

import HomeScreen from "./screens/HomeScreen";
import GamesScreen from "./screens/GamesScreen";
import DetailsScreen from "./screens/DetailsScreen";
import FavoritesScreen from "./screens/FavoritesScreen";
import SplashScreen from './screens/SplashScreen';

const Stack = createNativeStackNavigator();

const AnimatedTitle = () => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1200,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  return (
    <Animated.Text 
      style={{ 
        opacity: fadeAnim, 
        fontSize: 24, 
        fontWeight: 'bold', 
        color: '#4c8bf5',
        letterSpacing: 1.5,
      }}
    >
      GameHub
    </Animated.Text>
  );
};

function MainAppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: true }}>
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ headerTitle: (props) => <AnimatedTitle {...props} /> }} 
        />
        <Stack.Screen name="Games" component={GamesScreen} />
        <Stack.Screen name="Details" component={DetailsScreen} />
        <Stack.Screen name="Favoritos" component={FavoritesScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <SplashScreen />;
  }

  return <MainAppNavigator />;
}
