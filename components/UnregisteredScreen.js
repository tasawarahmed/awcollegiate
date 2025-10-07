// components/UnregisteredScreen.js
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Gallery from "./tabs/Gallery";
import Info from "./tabs/Info";
import Others from "./tabs/Others";

const Tab = createBottomTabNavigator();

export default function UnregisteredScreen() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Gallery" component={Gallery} />
      <Tab.Screen name="Info" component={Info} />
      <Tab.Screen name="Others" component={Others} />
    </Tab.Navigator>
  );
}
