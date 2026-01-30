import React from "react";
import { StyleSheet, TouchableOpacity, Text, Dimensions } from "react-native";
import colors from "../constants/colors";
import { Link } from "expo-router";

const screen = Dimensions.get("window");

const styles = StyleSheet.create({
  button: {
    width: screen.width * 0.9,
    backgroundColor: colors.black,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
    marginTop: 15,
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "bold",
  },
});

export const RedirectDefaultButton = ({
  text,
  href,
  onButtonPress,
  ...props
}) => {
  return <Link href={href}>{text}</Link>;
};
