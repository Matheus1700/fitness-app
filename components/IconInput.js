import React from "react";
import { View, TouchableOpacity, TextInput, StyleSheet } from "react-native";
import { Entypo } from "@expo/vector-icons";
import colors from "../constants/colors";

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    marginVertical: 10,
    marginHorizontal: 20,
    flexDirection: "row",
    borderRadius: 10,
    borderColor: colors.border,
    borderWidth: 1,
  },
  button: {
    padding: 15,
    borderRightColor: colors.border,
    borderRightWidth: 1,
    backgroundColor: colors.white,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
  },
  input: {
    flex: 1,
    padding: 10,
    fontSize: 16,
    color: colors.textLight,
  },
});

export const IconInput = ({
  value,
  onChangeText,
  nameIcon,
  placeholder,
  secureTextEntry,
  ...props
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button}>
        <Entypo name={nameIcon} size={20} color={colors.border} />
      </TouchableOpacity>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
};
