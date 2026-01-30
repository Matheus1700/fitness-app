import { React, useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { AntDesign } from "@expo/vector-icons";
import { collection, getDocs, doc, getDoc, addDoc } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import colors from "../../constants/colors";
import { Entypo } from "@expo/vector-icons";
import { Input } from "../../components/Input";
import { router, useLocalSearchParams } from "expo-router";
import { db } from "../../config/firebase.js";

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

export default function AdicionarTreinoPage({ params }) {
  const { id } = useLocalSearchParams();
  const [user, setUser] = useState(null);
  const [series, setSeries] = useState("");
  const [repeticoes, setRepeticoes] = useState("");
  const [peso, setPeso] = useState("");
  const [exercicio, setExercicio] = useState(null);

  const fetchExercicio = async () => {
    try {
      const docRef = doc(db, "Exercícios", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setExercicio(docSnap.data());
      } else {
        console.log("Nenhum exercício encontrado!");
      }
    } catch (error) {
      console.error("Erro ao buscar o exercício:", error);
    }
  };

  const inserirTreino = async () => {
    try {
      const novoTreino = {
        IdUsuario: user.uid,
        IdExercicio: id,
        Peso: peso,
        Repeticoes: repeticoes,
        Series: series,
        DataInclusao: new Date().toISOString(),
      };

      const docRef = await addDoc(collection(db, "Historico"), novoTreino);
      router.back()
    } catch (error) {
      console.error("Erro ao adicionar treino:", error.message);
    }
  }

  useEffect(() => {
    const auth = getAuth();
    const user = auth.currentUser;

    if (user) {
      setUser(user);
      fetchExercicio();
    } else {
      router.push("/signIn");
    }
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Entypo
          name="chevron-left"
          size={30}
          color={colors.black}
          onPress={() => router.back()}
        />
        <Text style={styles.title}>Adicionar Treino</Text>
      </View>
      <View>
        <Input
          placeholder="Digite a quantidade de séries"
          value={series}
          onChangeText={(value) => setSeries(value)}
          keyboardType="numeric"
        />
      </View>
      <View>
        <Input
          placeholder="Digite a quantidade de repetições"
          value={repeticoes}
          keyboardType="numeric"
          onChangeText={(value) => setRepeticoes(value)}
        />
      </View>
      <View>
        <Input
          placeholder="Digite a quantidade de peso"
          value={peso}
          onChangeText={(value) => setPeso(value)}
          keyboardType="numeric"
        />
      </View>
      
      <TouchableOpacity
        style={styles.fab}
        onPress={() => inserirTreino()}
      >
        <AntDesign name="plus" size={24} color="white" />
      </TouchableOpacity>
    </View>
  );
}
