import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Entypom, AntDesign } from "@expo/vector-icons";
import colors from "../../constants/colors";
import { getAuth, signOut } from "firebase/auth";
import { router } from "expo-router";

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
});

export default function UserPage() {
  const logout = async () => {
    const auth = getAuth();
    try {
      await signOut(auth);
      router.push("/signIn");
    } catch (error) {
      console.error("Erro ao desconectar:", error);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.item}
        onPress={() => logout()}
      >
        <Text style={styles.text}>Sair</Text>
        <AntDesign name="logout" size={24} color={colors.black} />
      </TouchableOpacity>
      <View style={styles.separator} />
    </View>
  );
}
