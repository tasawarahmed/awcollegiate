// components/tabs/Results.js
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  ImageBackground,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { BASE_URL } from "../../config/api";

const Results = ({ route }) => {
  const { id, name } = route.params;
  const [exams, setExams] = useState([]);
  const [selectedExamId, setSelectedExamId] = useState(null);
  const [selectedExamDescription, setSelectedExamDescription] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchExams = async () => {
      try {
        const response = await fetch(
          `${ BASE_URL}/Examinations`
        );
        const data = await response.json();
        setExams(data);
      } catch (error) {
        console.error("Error fetching examinations:", error);
      }
    };

    fetchExams();
  }, []);

  const fetchResults = async (examId) => {
    setLoading(true);
    try {
      const response = await fetch(
        `${ BASE_URL }/StudentResults/StudentsResultByStudentIdExamID/${id}/${examId}`
      );
      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error("Error fetching results:", error);
      setResults([]);
    }
    setLoading(false);
  };

  const calculateTotals = (resultsData) => {
    const totalMarks = resultsData.reduce(
      (sum, item) => sum + item.actualMarks,
      0
    );
    const obtainedMarks = resultsData.reduce(
      (sum, item) => sum + item.marksObtained,
      0
    );
    return { totalMarks, obtainedMarks };
  };

  const getEvaluationMessage = (percentage) => {
    if (percentage >= 81 && percentage <= 100) {
      return "Excellent!";
    } else if (percentage >= 61 && percentage <= 80) {
      return "The student needs improvement. Please take care of his studies.";
    } else {
      return "Serious attention is required regarding studies of student. Please visit the school office.";
    }
  };

  const renderTableRow = (item) => (
    <View>
      <View style={styles.tableRow}>
        <Text style={[styles.tableCell, styles.subjectColumn]}>
          {item.subjectName}
        </Text>
        <Text style={[styles.tableCell, styles.rightAlign]}>
          {item.actualMarks}
        </Text>
        <Text style={[styles.tableCell, styles.rightAlign]}>
          {item.marksObtained}
        </Text>
      </View>
      <View style={styles.line} />
    </View>
  );

  return (
    <ImageBackground
      source={require("../../assets/images/details_background_image.png")}
      style={styles.container}
    >
      <Text style={styles.heading}>{name}</Text>
      <Picker
        selectedValue={selectedExamId}
        onValueChange={(itemValue) => {
          setSelectedExamId(itemValue);
          const selected = exams.find(exam => itemValue === exam.examId);
          setSelectedExamDescription(selected.examDescription);
          if (itemValue !== null) fetchResults(itemValue);
        }}
        style={styles.picker}
      >
        <Picker.Item label="Please Select Exam" value={null} />
        {exams.map((exam) => (
          <Picker.Item
            key={exam.examId}
            label={exam.examDescription}
            value={exam.examId}
          />
        ))}
      </Picker>
      {loading ? (
        <ActivityIndicator size="large" color="#000" />
      ) : results.length > 0 ? (
        <View style={styles.tableContainer}>
          <Text style={styles.tableHeading}>Examination Result</Text>
          <Text style={styles.tableHeading}>{selectedExamDescription}</Text>
          <View style={styles.line} />
          <View style={styles.tableRow}>
            <Text style={[styles.tableHeader, styles.subjectColumn]}>
              Subjects
            </Text>
            <Text style={[styles.tableHeader, styles.centerAlign]}>
              Total Marks
            </Text>
            <Text style={[styles.tableHeader, styles.centerAlign]}>
              Obtained
            </Text>
          </View>
          <View style={styles.line} />
          <FlatList
            data={results}
            keyExtractor={(item, index) => `result-${index}`}
            renderItem={({ item }) => renderTableRow(item)}
          />
          <View style={styles.line} />
          <View style={styles.tableRow}>
            <Text style={[styles.tableHeader, styles.subjectColumn]}>
              Total
            </Text>
            <Text style={[styles.tableHeader, styles.rightAlign]}>
              {calculateTotals(results).totalMarks}
            </Text>
            <Text style={[styles.tableHeader, styles.rightAlign]}>
              {calculateTotals(results).obtainedMarks}
            </Text>
          </View>
          <View style={styles.doubleLine} />
          {/* Evaluation Section */}
          <View style={styles.evaluationContainer}>
            {(() => {
              const { totalMarks, obtainedMarks } = calculateTotals(results);
              const percentage = totalMarks
                ? Math.round((obtainedMarks / totalMarks) * 100)
                : 0;
              const evaluationMessage = getEvaluationMessage(percentage);
              return (
                <Text style={styles.evaluationText}>
                  <Text style={styles.boldText}>{name}</Text> has obtained{" "}
                  <Text style={styles.boldText}>{percentage}%</Text> marks.{" "}
                  <Text style={styles.boldText}>{evaluationMessage}</Text>
                </Text>
              );
            })()}
          </View>
        </View>
      ) : (
        <Text style={styles.noData}>No Results Data</Text>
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
    marginBottom: 20,
    color: "#000",
  },
  picker: {
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    borderRadius: 10,
    marginBottom: 10,
  },
  tableContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    padding: 10,
    borderRadius: 10,
    alignSelf: "center",
    width: "100%",
  },
  tableHeading: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    color: "#000",
  },
  tableRow: {
    flexDirection: "row",
    marginBottom: 5,
  },
  tableCell: {
    fontSize: 12,
    color: "#000",
  },
  tableHeader: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#000",
  },
  subjectColumn: {
    width: "40%",
    textAlign: "left",
  },
  centerAlign: {
    width: "30%",
    textAlign: "center",
  },
  rightAlign: {
    width: "30%",
    textAlign: "right",
  },
  line: {
    borderBottomWidth: 1,
    borderBottomColor: "#000",
    marginVertical: 2,
  },
  doubleLine: {
    borderBottomWidth: 2,
    borderBottomColor: "#000",
    marginVertical: 2,
  },
  evaluationContainer: {
    marginTop: 10,
    alignItems: "flex-start",
  },
  evaluationText: {
    fontSize: 12,
    fontStyle: "italic",
    color: "#000",
    textAlign: "left",
  },
  boldText: {
    fontWeight: "bold",
  },
  noData: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
    textAlign: "center",
  },
});

export default Results;
