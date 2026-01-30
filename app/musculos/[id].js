import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { doc, getDoc, collection, getDocs } from "firebase/firestore";
import { db } from "../../config/firebase.js";
import { Link } from "expo-router";
import { useLocalSearchParams, router } from "expo-router";
import colors from "../../constants/colors.js";
import { Entypo } from "@expo/vector-icons";

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  titleContainer: {
    flexDirection: "row",
    backgroundColor: colors.white,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
    width: "100%",
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    backgroundColor: colors.white,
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
  separator: {
    backgroundColor: colors.border,
    height: StyleSheet.hairlineWidth,
    marginLeft: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default function MusculosPage({ params }) {
  const { id } = useLocalSearchParams();
  const [musculo, setMusculo] = useState(null);
  const [exercicios, setExercicios] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMusculo = async () => {
    try {
      const docRef = doc(db, "Musculos", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setMusculo(docSnap.data());
        fetchExercicios(docSnap.id); // Chama a função para buscar exercícios
      } else {
        console.log("Nenhum músculo encontrado!");
      }
    } catch (error) {
      console.error("Erro ao buscar o músculo:", error);
    }
  };

  const fetchExercicios = async (musculoId) => {
    try {
      const exerciciosRef = collection(db, "Exercícios");
      const querySnapshot = await getDocs(exerciciosRef);
      const exerciciosData = [];

      querySnapshot.forEach((doc) => {
        const exercicio = { id: doc.id, ...doc.data() };
        if (exercicio.Musculos && exercicio.Musculos.includes(musculoId)) {
          exerciciosData.push(exercicio);
        }
      });

      setExercicios(exerciciosData);
    } catch (error) {
      console.error("Erro ao buscar os exercícios:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMusculo();
  }, []);

  const handlePress = (id) => {
    router.push(`/exercicios/${id}`);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  if (!musculo) {
    return <Text>Músculo não encontrado</Text>;
  }

  if (exercicios.length == 0) {
    return <Text>Sem exercícios para esse musculo</Text>;
  }

  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
              <Entypo
                name="chevron-left"
                size={30}
                color={colors.black}
                onPress={() => router.back()}
              />
              <Text style={styles.title}>{musculo.Nome}</Text>
            </View>
      <FlatList
        data={exercicios}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View>
            <TouchableOpacity style={styles.item} onPress={() => handlePress(item.id)}>
              <Text style={styles.text}>{item.Nome}</Text>
              <Entypo name="chevron-right" size={20} color={colors.blue} />
            </TouchableOpacity>
            <View style={styles.separator} />
          </View>
        )}
      />
    </View>
  );
}
