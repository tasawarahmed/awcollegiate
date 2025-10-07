import React, { useEffect } from "react";
import { View, Image, StyleSheet, Animated } from "react-native";

const SplashScreen = ({ navigation }) => {
  const scaleValue = new Animated.Value(0.1); // Initial scale value.
  const opacityValue = new Animated.Value(1); // Initial opacity value.

  useEffect(() => {
    Animated.sequence([
      Animated.timing(scaleValue, {
        toValue: 3, // Enlarges the logo to 3x size.
        duration: 4000, // Duration of scaling animation (4 seconds).
        useNativeDriver: true,
      }),
      Animated.timing(opacityValue, {
        toValue: 0, // Fade out effect.
        duration: 2000, // Duration of fading animation (2 seconds).
        useNativeDriver: true,
      }),
    ]).start(() => {
      navigation.replace("LandingPage"); // Navigate to the initial stack screen.
    });
  }, []);

  return (
    <View style={styles.container}>
      <Animated.Image
        source={require("../assets/images/full_logo.png")}
        style={[
          styles.logo,
          {
            transform: [{ scale: scaleValue }], // Scale animation.
            opacity: opacityValue, // Fade animation.
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff", // Set your splash screen background color.
  },
  logo: {
    width: 100,
    height: 100, // Initial size of the logo.
  },
});

export default SplashScreen;
