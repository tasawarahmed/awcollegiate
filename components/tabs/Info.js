import React, { useEffect, useState } from "react";
import { BASE_URL } from "../../config/api";     
import { View, Text, ImageBackground, ActivityIndicator, StyleSheet, FlatList } from "react-native";

const Info = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${ BASE_URL} /Announcements`);
        const result = await response.json();

        // Filter and sort data
        const today = new Date();
        const filteredAndSortedData = result
          .filter((item) => new Date(item.endDate) >= today) // Remove expired announcements
          .sort((a, b) => new Date(a.endDate) - new Date(b.endDate)); // Sort by endDate

        setData(filteredAndSortedData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const renderCard = ({ item }) => {
    const isUrgent = (new Date(item.endDate) - new Date()) / (1000 * 60 * 60 * 24) < 6;
    const formattedEndDate = new Date(item.endDate).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    return (
      <View
        style={[
          styles.card,
          {
            backgroundColor: isUrgent ? "rgba(255, 0, 0, 0.7)" : "rgba(173, 216, 230, 0.7)",
          },
        ]}
      >
        <Text style={[styles.text, isUrgent && styles.urgentText]}>
          <Text style={styles.boldText}>Date:</Text>{" "}
          <Text style={styles.italicText}>{formattedEndDate}</Text>
        </Text>
        <Text style={[styles.text, isUrgent && styles.urgentText]}>
          <Text style={styles.boldText}>Announcement:</Text>{" "}
          <Text style={styles.italicText}>{item.message}</Text>
        </Text>
      </View>
    );
  };

  return (
    <ImageBackground
      source={require("../../assets/images/white_background3.png")}
      style={styles.background}
    >
      <Text style={styles.heading}>Announcements</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" style={styles.loader} />
      ) : (
        <FlatList
          data={data}
          renderItem={renderCard}
          keyExtractor={(item) => item.id.toString()}
        />
      )}
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 20,
  },
  heading: {
    fontSize: 24,
    color: "black",
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "bold",
  },
  loader: {
    marginTop: 20,
  },
  card: {
    width: "90%",
    marginVertical: 10,
    padding: 20,
    borderRadius: 10,
  },
  text: {
    fontSize: 16,
    color: "black",
  },
  boldText: {
    fontWeight: "bold",
  },
  italicText: {
    fontStyle: "italic",
  },
  urgentText: {
    color: "white",
  },
});

export default Info;
