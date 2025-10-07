// App.js
import React, { useEffect, useState } from 'react';
import { View, Image, StyleSheet, Animated } from 'react-native';
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import LandingPage from "./components/LandingPage";
import MainScreen from "./components/MainScreen";
import DetailsScreen from "./components/DetailsScreen";
import UnregisteredScreen from "./components/UnregisteredScreen";
import SplashScreen from "./components/SplashScreen";

const Stack = createStackNavigator();

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
<NavigationContainer>
  <Stack.Navigator
    screenOptions={{ headerShown: false }}
    initialRouteName="SplashScreen"
  >
    <Stack.Screen name="SplashScreen" component={SplashScreen} />
    <Stack.Screen name="LandingPage" component={LandingPage} />
    <Stack.Screen name="MainScreen" component={MainScreen} />
    <Stack.Screen name="DetailsScreen" component={DetailsScreen} />
    <Stack.Screen name="UnregisteredScreen" component={UnregisteredScreen} />
  </Stack.Navigator>
</NavigationContainer>
  );
}

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff', // Background color for splash screen
  },
  logo: {
    width: 100, // Initial width of the logo
    height: 100, // Initial height of the logo
  },
  screenContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0', // Background color for main screens
  },
});

