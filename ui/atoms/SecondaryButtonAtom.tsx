import { StyleSheet, View, Text, Pressable } from "react-native";
import { ColorEnum } from "../../enums";

/**
 * Inline button
 * @param props
 * @returns
 */
const SecondaryButtonAtom = (props: { label: string; onPress: () => void }) => {
  return (
    <View style={styles.container}>
      <Pressable
        android_ripple={{ color: "#ccc" }}
        onPress={props.onPress}
        style={styles.pressable}
      >
        <Text style={styles.label}>{props.label}</Text>
      </Pressable>
    </View>
  );
};

export default SecondaryButtonAtom;

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    overflow: "hidden",
  },
  pressable: {},
  label: {
    color: ColorEnum.ACCENT,
    padding: 10,
    fontSize: 14,
    textAlign: "center",
  },
});
