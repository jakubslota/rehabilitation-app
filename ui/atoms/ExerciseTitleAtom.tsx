import React from "react";
import { StyleSheet, View, Text } from "react-native";

/**
 * Frame 38
 * Current exercise title
 * @param props
 * @returns
 */
const ExerciseTitleAtom = (props: { label: string }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{props.label}</Text>
    </View>
  );
};

export default ExerciseTitleAtom;

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  label: {
    textAlign: "center",
    fontSize: 32,
  },
});
