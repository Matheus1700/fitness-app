import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import colors from "../../constants/colors";
import { Entypo, AntDesign } from "@expo/vector-icons";
import { Input } from "../../components/Input";
import { db } from "../../config/firebase";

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
    elevation: 5,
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
    backgroundColor: "white",
    padding: 15,
    marginVertical: 5,
    marginHorizontal: 10,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  text: {
    fontSize: 16,
  },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 20,
    backgroundColor: colors.black,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  exercicioTitle: {
    marginHorizontal: 20,
    marginTop: 15,
    marginBottom: 5,
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default function EditarTreinoPage() {
    const { id } = useLocalSearchParams();
    const [historico, setHistorico] = useState(null);
    const [series, setSeries] = useState("");
    const [repeticoes, setRepeticoes] = useState("");
    const [peso, setPeso] = useState("");
  
    const fetchHistorico = async () => {
      try {
        if (!id) return;
  
        const docRef = doc(db, "Historico", id);
        const docSnap = await getDoc(docRef);
  
        if (docSnap.exists()) {
          const data = docSnap.data();
          setHistorico(data);
        } else {
          console.log("Nenhum treino encontrado!");
        }
      } catch (error) {
        console.error("Erro ao buscar o exercício:", error);
      }
    };
  
    useEffect(() => {
      if (historico) {
        setSeries(historico.Series ? String(historico.Series) : "");
        setRepeticoes(historico.Repeticoes ? String(historico.Repeticoes) : "");
        setPeso(historico.Peso ? String(historico.Peso) : "");
      }
    }, [historico]);
  
    useEffect(() => {
      fetchHistorico();
    }, [id]);
  
    const editarTreino = async () => {
      if (!series || !repeticoes || !peso) {
        Alert.alert("Erro", "Todos os campos devem ser preenchidos!");
        return;
      }
  
      try {
        const docRef = doc(db, "Historico", id);
        await updateDoc(docRef, {
          Series: parseInt(series, 10),
          Repeticoes: parseInt(repeticoes, 10),
          Peso: parseFloat(peso),
        });
  
        Alert.alert("Sucesso", "Treino atualizado com sucesso!");
        fetchHistorico();
        router.back();
      } catch (error) {
        console.error("Erro ao atualizar o treino:", error);
        Alert.alert("Erro", "Não foi possível atualizar o treino.");
      }
    };
  
    return (
      <View style={styles.container}>
        <View style={styles.titleContainer}>
          <Entypo
            name="chevron-left"
            size={30}
            color="black"
            onPress={() => router.back()}
          />
          <Text style={styles.title}>Editar Treino</Text>
        </View>
  
        <View>
          <Input
            placeholder="Digite a quantidade de séries"
            value={series}
            onChangeText={setSeries}
            keyboardType="numeric"
          />
        </View>
        <View>
          <Input
            placeholder="Digite a quantidade de repetições"
            value={repeticoes}
            onChangeText={setRepeticoes}
            keyboardType="numeric"
          />
        </View>
        <View>
          <Input
            placeholder="Digite o peso"
            value={peso}
            onChangeText={setPeso}
            keyboardType="numeric"
          />
        </View>
  
        <TouchableOpacity style={styles.fab} onPress={editarTreino}>
          <AntDesign name="save" size={24} color="white" />
        </TouchableOpacity>
      </View>
    );
  }