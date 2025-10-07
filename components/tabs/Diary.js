// StudentDiary.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  ImageBackground,
  Alert,
  ScrollView
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { BASE_URL } from '../../config/api';

export default function StudentDiary() {
  const route = useRoute();
  const { id, name, stuCurrentClass } = route.params;

  const today = new Date();
  const formatDate = (date) =>
    `${String(date.getDate()).padStart(2, '0')}-${String(date.getMonth() + 1).padStart(2, '0')}-${date.getFullYear()}`;
  const [dateText, setDateText] = useState(formatDate(today));
  const [diaryData, setDiaryData] = useState(null);

  const validateDate = (text) => {
    const regex = /^(\d{2})-(\d{2})-(\d{4})$/;
    const match = text.match(regex);
    if (!match) return false;
    const [_, dd, mm, yyyy] = match;
    const date = new Date(`${yyyy}-${mm}-${dd}`);
    return date && date.getDate() === parseInt(dd) && date.getMonth() + 1 === parseInt(mm);
  };

  const handleSearch = async () => {
    if (!validateDate(dateText)) {
      Alert.alert('Invalid Date', 'Please enter a valid date in dd-mm-yyyy format.');
      return;
    }

    const [dd, mm, yyyy] = dateText.split('-');
    try {
      const response = await fetch(`${BASE_URL}/Diary/StudentsDiary/${stuCurrentClass}/${parseInt(dd)}/${parseInt(mm)}/${parseInt(yyyy)}`);
      const data = await response.json();
      setDiaryData(data);
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch diary data.');
    }
  };

  const renderDiary = () => {
    const [dd, mm, yyyy] = dateText.split('-');
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const heading = `Diary for ${parseInt(dd)}-${monthNames[parseInt(mm) - 1]}-${yyyy}`;

    return (
      <View style={styles.diaryBox}>
        <Text style={styles.diaryHeading}>{heading}</Text>
        {diaryData && diaryData.length > 0 ? (
          <View style={styles.table}>
            <View style={styles.tableRow}>
              <Text style={styles.tableHeader}>Subject</Text>
              <Text style={styles.tableHeader}>Task</Text>
            </View>
            {diaryData.map((item) =>
              item.task ? (
                <View key={item.id} style={styles.tableRow}>
                  <Text style={styles.tableCell}>{item.subject}</Text>
                  <Text
                    style={[
                      styles.tableCell,
                      /[\u0600-\u06FF]/.test(item.task) && styles.urduText
                    ]}
                  >
                    {item.task}
                  </Text>
                </View>
              ) : null
            )}
          </View>
        ) : (
          <Text style={styles.noDiary}>No diary for given date</Text>
        )}
      </View>
    );
  };

  return (
    <ImageBackground
      source={require('../../assets/images/details_background_image.png')}
      style={styles.background}
    >
      <Text style={styles.heading}>{name}</Text>
      <ScrollView contentContainerStyle={styles.container}>
        
        <View style={styles.searchSection}>
          <TextInput
            style={styles.input}
            value={dateText}
            onChangeText={setDateText}
            placeholder="dd-mm-yyyy"
          />
          <Button title="Search" onPress={handleSearch} />
        </View>
        {diaryData !== null && renderDiary()}
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover'
  },
  container: {
    padding: 20
  },
    heading: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 50,
    marginBottom: 0,
    color: "#000", // Changed to black
  },

  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20
  },
  searchSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#999',
    padding: 10,
    marginRight: 10,
    borderRadius: 5,
    backgroundColor: '#fff'
  },
  diaryBox: {
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderRadius: 10,
    padding: 15
  },
  diaryHeading: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10
  },
  table: {
    borderTopWidth: 1,
    borderColor: '#666'
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: '#666',
    paddingVertical: 8
  },
  tableHeader: {
    flex: 1,
    fontWeight: 'bold'
  },
  tableCell: {
    flex: 1
  },
  urduText: {
    textAlign: 'right',
    fontFamily: 'Noto Nastaliq Urdu' // Make sure this font is loaded in your project
  },
  noDiary: {
    fontStyle: 'italic',
    fontWeight: 'bold',
    marginTop: 10
  }
});
