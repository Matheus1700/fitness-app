import React from "react";
import {
  View,
  Image,
  StyleSheet,
  Dimensions,
  StatusBar,
  SafeAreaView
} from "react-native";
import { Link } from "expo-router";
import colors from "../constants/colors.js";

const screen = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: screen.width * 0.95,
    height: screen.height * 0.4,
    resizeMode: "contain",
  },
  defaultButton: {
    width: screen.width * 0.9,
    backgroundColor: colors.black,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
    color: colors.white,
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  outlineButton: {
    width: screen.width * 0.9,
    backgroundColor: colors.white,
    borderColor: colors.black,
    borderWidth: 2,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
    marginTop: 15,
    color: colors.black,
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  containerButton: {
    marginTop: 40,
  },
});

export default function Page() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={colors.white}/>
      <Image
        source={require("../assets/images/undraw-personal-trainer.png")}
        style={styles.logo}
      />
      <View style={styles.containerButton}>
        <Link href="/signIn" style={styles.defaultButton}>Entre</Link>
        <Link href="/signUp" style={styles.outlineButton}>
          Cadastre-se
        </Link>
      </View>
    </SafeAreaView>
  );
}
