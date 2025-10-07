// components/tabs/Fee.js
import React, { useState, useEffect } from "react";
import { BASE_URL } from "../../config/api";  
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ImageBackground,
  Image,
  ActivityIndicator,
} from "react-native";

const Fee = ({ route }) => {
  const { id, name } = route.params;
  const [payableFees, setPayableFees] = useState([]);
  const [paidFees, setPaidFees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeeData = async () => {
      try {
        // Fetch payable fees
        const payableResponse = await fetch(
          `${ BASE_URL}/StudentsFees/GetPayableFeeByStudentId/${id}`
        );
        const payableData = await payableResponse.json();
        setPayableFees(payableData);

        // Fetch paid fees
        const paidResponse = await fetch(
          `${ BASE_URL}/StudentsFees/GetPaidFeeByStudentId/${id}`
        );
        const paidData = await paidResponse.json();
        setPaidFees(paidData);
      } catch (error) {
        console.error("Error fetching fee data:", error);
        setPayableFees([]);
        setPaidFees([]);
      }
      setLoading(false);
    };

    fetchFeeData();
  }, [id]);

  const renderPayableFee = ({ item }) => (
    <View style={styles.card}>
      <Image
        source={require("../../assets/icons/unpaid2.png")}
        style={styles.image}
      />
      <View style={styles.details}>
        <Text style={styles.text}>
          <Text style={styles.label}>Fee Month: </Text>
          <Text style={styles.value}>
            {item.feeMonth}, {item.year}
          </Text>
        </Text>
        <Text style={styles.text}>
          <Text style={styles.label}>Fee Type: </Text>
          <Text style={styles.value}>{item.feeTypeDesc}</Text>
        </Text>
        <Text style={styles.text}>
          <Text style={styles.label}>Amount Due: </Text>
          <Text style={styles.value}>{item.feeDue}</Text>
        </Text>
        <Text style={styles.text}>
          <Text style={styles.label}>Amount Unpaid: </Text>
          <Text style={styles.value}>{item.feeUnpaid}</Text>
        </Text>
      </View>
    </View>
  );

  const renderPaidFee = ({ item }) => (
    <View style={styles.card}>
      <Image
        source={require("../../assets/icons/tick_paid.png")}
        style={styles.image}
      />
      <View style={styles.details}>
        <Text style={styles.text}>
          <Text style={styles.label}>Payment Date: </Text>
          <Text style={styles.value}>
            {new Date(item.date).toLocaleDateString("en-US", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </Text>
        </Text>
        <Text style={styles.text}>
          <Text style={styles.label}>Fee Month: </Text>
          <Text style={styles.value}>
            {item.feeMonth}, {item.year}
          </Text>
        </Text>
        <Text style={styles.text}>
          <Text style={styles.label}>Fee Type: </Text>
          <Text style={styles.value}>{item.feeTypeDesc}</Text>
        </Text>
        <Text style={styles.text}>
          <Text style={styles.label}>Amount Paid: </Text>
          <Text style={styles.value}>{item.feePaid}</Text>
        </Text>
      </View>
    </View>
  );

  return (
    <ImageBackground
      source={require("../../assets/images/details_background_image.png")}
      style={styles.container}
    >
      <Text style={styles.heading}>{name}</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <>
          <Text style={styles.sectionHeading}>
            Fee Record (Unpaid and Paid):
          </Text>
          {payableFees.length > 0 ? (
            <FlatList
              data={payableFees}
              keyExtractor={(item, index) => `payable-${index}`}
              renderItem={renderPayableFee}
            />
          ) : (
            <Text style={styles.noData}>No Unpaid Fee in Record</Text>
          )}
          {/* <Text style={styles.sectionHeading}>Fee Paid:</Text> */}
          {paidFees.length > 0 ? (
            <FlatList
              data={paidFees}
              keyExtractor={(item, index) => `paid-${index}`}
              renderItem={renderPaidFee}
            />
          ) : (
            <Text style={styles.noData}>No Paid Fee in Record</Text>
          )}
        </>
      )}
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 30,
    marginBottom: 0,
    color: "#000", // Changed to black
  },
  sectionHeading: {
    fontSize: 14,
    fontWeight: "bold",
    marginTop: 15,
    marginBottom: 0,
    color: "#000", // Changed to black
  },
  card: {
    flexDirection: "row",
    backgroundColor: "rgba(255, 255, 255, 0.8)", // White background with 50% opacity
    borderRadius: 10,
    padding: 10,
    marginVertical: 10,
    alignItems: "center",
    // shadowColor: '#000',
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.2,
    // shadowRadius: 4,
    // elevation: 2,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 25,
    marginRight: 10,
  },
  details: {
    flex: 1,
  },
  text: {
    fontSize: 12,
    color: "#000", // Changed to black
    marginBottom: 5,
  },
  label: {
    fontWeight: "bold",
    color: "#000", // Changed to black
  },
  value: {
    fontStyle: "italic",
    color: "#000", // Changed to black
  },
  noData: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000", // Changed to black
    textAlign: "center",
  },
});

export default Fee;
