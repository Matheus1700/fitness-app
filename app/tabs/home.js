import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { router } from "expo-router";
import { db } from "../../config/firebase.js";
import { collection, getDocs } from "firebase/firestore";
import colors from "../../constants/colors.js";
import { Entypo } from "@expo/vector-icons";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  item: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  text: {
    fontSize: 16,
    color: colors.text,
  },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 20,
    backgroundColor: "#6200ee",
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignmusculo: "center",
    elevation: 5, // Sombra no Android
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  separator: {
    backgroundColor: colors.border,
    height: StyleSheet.hairlineWidth,
    marginLeft: 20,
  },
});

export default function HomePage() {
  const [musculo, setMusculo] = useState([]);

  const fetchMusculo = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "Musculos"));
      const musculosArray = [];
      querySnapshot.forEach((doc) => {
        musculosArray.push({ id: doc.id, ...doc.data() });
      });

      musculosArray.sort((a, b) => a.Nome.localeCompare(b.Nome));
      setMusculo(musculosArray);
    } catch (error) {
      console.error("Erro ao buscar itens:", error);
    }
  };

  useEffect(() => {
    fetchMusculo();
  }, []);

  const handlePress = (id) => {
    router.push(`/musculos/${id}`);
  };

  const renderItem = ({ item }) => (
    <View>
      <TouchableOpacity
        style={styles.item}
        onPress={() => handlePress(item.id)}
      >
        <Text style={styles.text}>{item.Nome}</Text>
        <Entypo name="chevron-right" size={20} color={colors.blue} />
      </TouchableOpacity>
      <View style={styles.separator} />
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={musculo}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
}
