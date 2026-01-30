import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Image, Dimensions } from "react-native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../config/firebase.js";
import { IconInput } from "../components/IconInput.js";
import { DefaultButton } from "../components/DefaultButton.js";
import { LinkButton } from "../components/LinkButton.js";
import colors from "../constants/colors";
import { router } from "expo-router";

const screen = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: screen.width * 0.95,
    height: screen.height * 0.4,
    resizeMode: "contain",
  },
  containerButton: {
    marginTop: 30,
  },
});

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit= async () => {
    if(email && password) {
      await signInWithEmailAndPassword(auth, email, password)
        .then(() => {
          const usuario = auth.currentUser;
          if (usuario.emailVerified) {
            router.push("/tabs/home");
          } else {
            alert("Seu e-mail ainda não foi verificado. Por favor, verifique sua caixa de entrada.");
          }
        })
        .catch(err => {
          alert(err.message)
        });
    }
  }

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/undraw-authentication.png")}
        style={styles.logo}
      />
      <IconInput
        nameIcon="email"
        placeholder="Digite seu e-mail"
        secureTextEntry={false}
        value={email}
        onChangeText={(value) => setEmail(value)}
      />
      <IconInput
        nameIcon="key"
        placeholder="Digite sua senha"
        secureTextEntry={true}
        value={password}
        onChangeText={(value) => setPassword(value)}
      />
      <View style={styles.containerButton}>
        <DefaultButton text="Entrar" onPress={handleSubmit}/>
        <LinkButton href="/signUp" text="Ainda não tem conta? Cadastre-se." />
      </View>
    </View>
  );
}
