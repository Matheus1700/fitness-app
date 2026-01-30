import React from "react";
import { View, StyleSheet } from "react-native";
import { Link } from "expo-router";
import colors from "../constants/colors";

const styles = StyleSheet.create({
    container: {
        marginTop: 5
    }
});

export const LinkButton = ({ href, text, alignItems = "center", ...props }) => {
    return(
        <View style={[styles.container, {alignItems}]}>
            <Link href={href}>{text}</Link>
        </View>
    );
}
