import React, { useState } from "react";
import { View, StyleSheet, Image, Dimensions } from "react-native";
import { IconInput } from "../components/IconInput.js";
import { DefaultButton } from "../components/DefaultButton.js";
import { LinkButton } from "../components/LinkButton.js";
import colors from "../constants/colors.js";
import { createUserWithEmailAndPassword, updateProfile, sendEmailVerification } from "firebase/auth";
import { auth } from "../config/firebase.js";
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

export default function SignUpPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = async () => {
    if (email && password) {
      await createUserWithEmailAndPassword(auth, email, password)
        .then(async () => {
          auth.currentUser.reload();
          console.log("ds",auth.currentUser)
          await sendEmailVerification(auth.currentUser)
          await updateProfile(auth.currentUser, { displayName: name })
            .then(() => {
              router.push("/signIn");
            })
            .catch((err) => {
              console.log(err);
            });
        })
        .catch((err) => {
          // if (err.code === "auth/email-already-in-use")
          //   alert("Endereço de email já está em uso!");
          // else if (err.code === "auth/invalid-email")
          //   alert("Endereço de email é inválido!");
          // else alert(err.message);
        });
    }
  };
  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/undraw-sign-up.png")}
        style={styles.logo}
      />
      <IconInput
        nameIcon="user"
        placeholder="Digite seu nome"
        secureTextEntry={false}
        value={name}
        onChangeText={(value) => setName(value)}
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
        <DefaultButton text="Cadastrar" onPress={handleSubmit} />
        <LinkButton href="/signIn" text="Já tem conta? Entre." />
      </View>
    </View>
  );
}
