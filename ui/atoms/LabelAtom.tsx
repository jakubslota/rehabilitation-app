import { StyleSheet, View, Text, StyleProp, TextStyle } from "react-native";

/**
 * Frame 26
 * Label on a header
 * @param props
 * @returns
 */
const LabelAtom = (props: { label: string; style?: StyleProp<TextStyle> }) => {
  return (
    <View>
      <Text style={[styles.label, props.style]}>{props.label}</Text>
    </View>
  );
};

export default LabelAtom;

const styles = StyleSheet.create({
  label: {
    fontSize: 20,
  },
});
