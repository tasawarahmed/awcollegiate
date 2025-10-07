// components/LandingPage.js

import React, { useState } from "react";
import {
  View,
  Text,
  ImageBackground,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

const LandingPage = ({ navigation }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const maskUsername = (text) => {
    // Remove any non-digit characters
    const cleanedText = text.replace(/\D/g, "");

    // Apply the mask format
    let maskedText = cleanedText;
    if (cleanedText.length > 4) {
      maskedText = `${cleanedText.slice(0, 4)}-${cleanedText.slice(4, 11)}`;
    }

    setUsername(maskedText);
  };

  const validateLogin = () => {
    const cleanedUsername = username.replace(/-/g, ""); // Remove dashes for validation
    const usernameRegex = /^\d{11}$/;
    if (usernameRegex.test(cleanedUsername) && password === "Hello") {
      navigation.navigate("MainScreen", { username: cleanedUsername }); // Pass cleaned username
    } else {
      alert(
        'Invalid credentials. Username must be a 11-digit number and password must be "Hello".'
      );
    }
  };

  return (
    <ImageBackground
      source={require("../assets/images/background_image.png")}
      style={styles.background}
    >
      {/* Content Box */}
      <View style={styles.contentBox}>
        {/* Logo */}
        <Image
          source={require("../assets/images/full_logo_textonlyR.png")}
          style={styles.logo}
        />

        {/* Welcome Message */}
        <Text style={styles.welcomeText}>Welcome!</Text>

        {/* Input Fields */}
        <View style={styles.inputGroup}>
          <Text>Username</Text>
          <TextInput
            style={styles.input}
            placeholder="Username"
            keyboardType="numeric"
            value={username}
            onChangeText={maskUsername}
          />
          <Text>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Password"
            secureTextEntry={true}
            value={password}
            onChangeText={setPassword}
          />
        </View>

        {/* Buttons */}
        <TouchableOpacity
          style={[styles.button, styles.loginButton]}
          onPress={validateLogin}
        >
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.continueButton]}
          onPress={() => navigation.navigate("UnregisteredScreen")}
        >
          <Text style={styles.buttonText}>Continue Unregistered</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: "cover",
  },
  contentBox: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 10,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 20,
    alignItems: "center",
    justifyContent: "center",
    top: "15%",
    width: "90%",
  },
  logo: {
    transform: [{ scale: 0.95 }],
    marginTop: 20,
    marginBottom: 30,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  inputGroup: {
    alignSelf: "stretch",
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  button: {
    width: "100%",
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: "center",
    marginTop: 10,
  },
  loginButton: {
    backgroundColor: "#007BFF", // Blue button for login
  },
  continueButton: {
    backgroundColor: "#28A745", // Green button for continue unregistered
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  forgotPassword: {
    color: "#007BFF",
    marginTop: 10,
    textDecorationLine: "underline",
  },
});

export default LandingPage;
