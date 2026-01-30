import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  FlatList,
  TouchableOpacity,
  Alert
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { getAuth } from "firebase/auth";
import { doc, getDoc, collection, getDocs, deleteDoc } from "firebase/firestore";
import { db } from "../../config/firebase.js";
import colors from "../../constants/colors.js";
import { Entypo } from "@expo/vector-icons";
import { Link } from "expo-router";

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
    paddingHorizontal: 20,
    paddingVertical: 16,
    justifyContent: "space-between",
    marginBottom: 5,
  },
  itemInfoContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 5,
  },
  itemInfo: {
    alignItems: "center",
  },
  itemIcons: {
    flexDirection: "row",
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
});

export default function ExerciciosPage({ params }) {
  const { id } = useLocalSearchParams();
  const [user, setUser] = useState(null);
  const [exercicio, setExercicio] = useState(null);
  const [historico, setHistorico] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchExercicio = async (userUid) => {
    try {
      const docRef = doc(db, "Exercícios", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setExercicio(docSnap.data());
        fetchHistorico(docSnap.id, userUid);
      } else {
        console.log("Nenhum exercício encontrado!");
      }
    } catch (error) {
      console.error("Erro ao buscar o exercício:", error);
    }
  };

  const fetchHistorico = async (idExercicio, userUid) => {
    try {
      const historicoRef = collection(db, "Historico");
      const querySnapshot = await getDocs(historicoRef);
      const historicoData = [];

      querySnapshot.forEach((doc) => {
        const historico = { id: doc.id, ...doc.data() };

        if (
          historico.IdUsuario == userUid &&
          historico.IdExercicio == idExercicio
        ) {
          historicoData.push(historico);
        }
      });

      setHistorico(historicoData);
    } catch (error) {
      console.error("Erro ao buscar os históricos:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatarData = (dataISO) => {
    const data = new Date(dataISO);
    const dia = String(data.getDate()).padStart(2, "0");
    const mes = String(data.getMonth() + 1).padStart(2, "0"); // +1 porque o mês começa do 0
    const ano = data.getFullYear();
    return `${dia}/${mes}/${ano}`;
  };

  const handlePress = () => {
    router.push(`/adicionarTreino/${id}`);
  };

  const confirmarExcluir = (idTreino) => {
    Alert.alert(
      "Excluir Treino",
      "Deseja excluir esse treino?",
      [
          {
              text: "Cancelar",
              style: "cancel"
          },
          { text: "OK", onPress: () => excluirTreino(idTreino) }
      ]
  );
  };

  const excluirTreino = async (idTreino) => {
    try {
      await deleteDoc(doc(db, "Historico", idTreino));
      setHistorico((prev) => prev.filter((historico) => historico.id !== idTreino))
    } catch (error) {
      console.error("Erro ao excluir treino:", error);
    }
  }

  const editarTreino = async (idTreino) => {
    router.push(`/editarTreino/${idTreino}`);
  }

  useEffect(() => {
    const auth = getAuth();
    const user = auth.currentUser;

    if (user) {
      setUser(user);
      fetchExercicio(user.uid);
    } else {
      router.push("/signIn");
    }
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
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
        <Text style={styles.title}>{exercicio.Nome}</Text>
      </View>
      <FlatList
        data={historico}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View>
            <TouchableOpacity style={styles.item}>
              <View>
                <Text>{formatarData(item.DataInclusao)}</Text>
              </View>
              <View style={styles.itemInfoContainer}>
                <View style={styles.itemInfo}>
                  <Text>Séries</Text>
                  <Text style={styles.text}>{item.Series}</Text>
                </View>
                <View style={styles.itemInfo}>
                  <Text>Repetições</Text>
                  <Text style={styles.text}>{item.Repeticoes}</Text>
                </View>
                <View style={styles.itemInfo}>
                  <Text>Peso</Text>
                  <Text style={styles.text}>{item.Peso}</Text>
                </View>
                <View style={styles.itemIcons}>
                  <Entypo
                    name="pencil"
                    size={25}
                    color={colors.black}
                    style={{ marginRight: 5 }}
                    onPress={() => editarTreino(item.id)}
                  />
                  <Entypo name="trash" size={25} color={colors.danger} onPress={() => confirmarExcluir(item.id)}/>
                </View>
              </View>
            </TouchableOpacity>
            <View style={styles.separator} />
          </View>
        )}
      />

      <TouchableOpacity style={styles.fab} onPress={() => handlePress()}>
        <Entypo name="plus" size={20} color={colors.white} />
      </TouchableOpacity>
    </View>
  );
}
