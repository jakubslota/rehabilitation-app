import { StyleSheet, View, Text } from "react-native";

/**
 * Frame 41
 * Exercise status
 * @param props
 * @returns
 */
const StatusAtom = (props: { label: string; value: string }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.value}>{props.value}</Text>
      <Text style={styles.label}>{props.label}</Text>
    </View>
  );
};

export default StatusAtom;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  value: {
    fontWeight: "bold",
    fontSize: 32,
  },
  label: {
    fontSize: 14,
  },
});
