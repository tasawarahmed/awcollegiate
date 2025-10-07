// components/tabs/Gallery.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
  Modal,
  Image,
} from "react-native";

const Gallery = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    require("../../assets/gallery/1.jpg"),
    require("../../assets/gallery/2.jpg"),
    require("../../assets/gallery/3.jpg"),
    require("../../assets/gallery/4.jpg"),
  ];

  const openImage = (image) => {
    setSelectedImage(image);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedImage(null);
  };

  return (
    <ImageBackground
      source={require("../../assets/images/white_background3.png")}
      style={styles.background}
    >
      <Text style={styles.heading}>Gallery</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.scrollView}
      >
        {images.map((image, index) => (
          <TouchableOpacity key={index} onPress={() => openImage(image)}>
            <Image source={image} style={styles.imageThumbnail} />
          </TouchableOpacity>
        ))}
      </ScrollView>
      {modalVisible && (
        <Modal transparent={true} animationType="fade" visible={modalVisible}>
          <View style={styles.modalContainer}>
            <Image source={selectedImage} style={styles.enlargedImage} />
            <TouchableOpacity style={styles.closeButton} onPress={closeModal}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </Modal>
      )}
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: "cover",
    padding: 20,
  },
  heading: {
    fontSize: 24,
    color: "black",
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "bold",
  },
  scrollView: {
    marginBottom: 20,
  },
  imageThumbnail: {
    width: 100,
    height: 100,
    marginRight: 10,
    borderRadius: 10,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.8)",
  },
  enlargedImage: {
    width: 300,
    height: 300,
    borderRadius: 10,
  },
  closeButton: {
    marginTop: 20,
    padding: 10,
    backgroundColor: "white",
    borderRadius: 5,
  },
  closeButtonText: {
    color: "black",
    fontWeight: "bold",
  },
});

export default Gallery;
