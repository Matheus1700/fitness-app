import React from "react";
import { View, Text, StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "lightpink",
        justifyContent: "center",
        alignItems: "center"
    }
});

export default function RecoverPasswordPage() {
    return(
        <View style={styles.container}>
            <Text>Recover Password Page</Text>
        </View>
    );
}

