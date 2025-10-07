// components/MainScreen.js

import React, { useState, useEffect } from "react";
import { BASE_URL } from "../config/api"; // Import the BASE_URL from config
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from "react-native";

const MainScreen = ({ route, navigation }) => {
  const { username } = route.params;
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudentData = async () => {
      try {
        const response = await fetch(
          `${BASE_URL}/Students/GetByFatherMobile/${username}`
        );
        const data = await response.json();
        setStudents(data);
      } catch (error) {
        console.error("Error fetching data:", error);
        setStudents([]);
      }
      setLoading(false);
    };
    fetchStudentData();
  }, [username]);

  const renderStudent = ({ item }) => {
    const imageSource =
      item.stuGender === "Male"
        ? require("../assets/icons/boy.png")
        : require("../assets/icons/girl.png");

    return (
      <View
        style={styles.card}
        onTouchEnd={() =>
          navigation.navigate("DetailsScreen", {
            id: item.stuId,
            name: item.stuName,
            stuCurrentClass: item.stuCurrentClass
          })
        }
      >
        <Image source={imageSource} style={styles.image} />
        <View style={styles.details}>
          <Text style={styles.text}>
            <Text style={styles.label}>ID: </Text>
            {item.stuId}
          </Text>
          <Text style={styles.text}>
            <Text style={styles.label}>Name: </Text>
            {item.stuName}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <ImageBackground
      source={require("../assets/images/list_background_image.png")}
      style={styles.background}
    >
      <View style={styles.container}>
        <Text style={styles.heading}>Select a Student</Text>
        {loading ? (
          <ActivityIndicator
            size="large"
            color="#0000ff"
            style={styles.loader}
          />
        ) : students.length > 0 ? (
          <FlatList
            data={students}
            keyExtractor={(item) => item.stuId.toString()}
            renderItem={renderStudent}
          />
        ) : (
          <Text style={styles.noData}>
            No Data Found For Your Login. Please Contact School Office.
          </Text>
        )}
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: "cover",
  },
  container: {
    flex: 1,
    padding: 20,
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0000ff",
    marginBottom: 10,
    marginTop: 20,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "rgba(0, 0, 255, 0.5)", // Blue background with 50% opacity
    borderRadius: 10,
    padding: 10,
    marginVertical: 10,
    alignItems: "center",
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
  },
  details: {
    flex: 1,
  },
  text: {
    fontSize: 16,
    color: "#000",
  },
  label: {
    fontWeight: "bold",
  },
  noData: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  loader: {
    marginTop: 20,
  },
});

export default MainScreen;
