// components/DetailsScreen.js

import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Fee from "./tabs/Fee";
import Results from "./tabs/Results";
import Diary from "./tabs/Diary";
import { Ionicons } from "@expo/vector-icons"; // Icons library
import { BASE_URL } from "../config/api"; 

export default function DetailsScreen({ route }) {
  const { id, name, stuCurrentClass } = route.params; // Extract parameters passed from previous screen

  const Tab = createBottomTabNavigator();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false, // Hide header for all tabs
        tabBarStyle: {
          backgroundColor: "rgba(255, 255, 255, 0.8)", // White background with opacity 50%
          // borderTopLeftRadius: 20,
          // borderTopRightRadius: 20,
          // overflow: "hidden",
        },
        tabBarIconStyle: { opacity: 0.8 }, // Optional: Customize icon opacity
      }}
    >
      <Tab.Screen
        name="Fee"
        component={Fee}
        initialParams={{ id, name }} // Pass parameters to Fee screen
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="wallet" size={size} color={color} />
          ), // Icon for 'Fee'
        }}
      />
      <Tab.Screen
        name="Results"
        component={Results}
        initialParams={{ id, name }} // Pass parameters to Results screen
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="analytics" size={size} color={color} />
          ), // Icon for 'Results'
        }}
      />
      <Tab.Screen
        name="Diary"
        component={Diary}
        initialParams={{ id, name, stuCurrentClass }} // Pass parameters to Diary screen
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="book" size={size} color={color} />
          ), // Icon for 'Diary'
        }}
      />
    </Tab.Navigator>
  );
}
