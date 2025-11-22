import { StyleSheet, View, Text } from "react-native";

/**
 * Main app title in registation
 * @param props
 * @returns
 */
const TitleAtom = (props: { label: string }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{props.label}</Text>
    </View>
  );
};

export default TitleAtom;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 20,
  },
  label: {
    fontSize: 32,
  },
});
