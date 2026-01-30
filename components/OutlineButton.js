import React from "react";
import {
  StyleSheet,
  TouchableOpacity,
  Text,
  Dimensions,
} from "react-native";
import colors from "../constants/colors";

const screen = Dimensions.get("window");

const styles = StyleSheet.create({
  button: {
    width: screen.width * 0.9,
    backgroundColor: colors.white,
    borderColor: colors.black,
    borderWidth: 2,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
    marginTop: 15
  },
  buttonText: {
    color: colors.black,
    fontSize: 16,
    fontWeight: "bold"
  }
});

export const OutlineButton = ({ text, width, onButtonPress, ...props }) => {
  return (
    <TouchableOpacity width={width} onPress={onButtonPress} style={styles.button}>
      <Text style={styles.buttonText}>{text}</Text>
    </TouchableOpacity>
  );
};