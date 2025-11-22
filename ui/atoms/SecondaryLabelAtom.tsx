import { StyleProp, StyleSheet, Text, TextStyle } from "react-native";

/**
 * Frame 26
 * Label on a header
 * @param props
 * @returns
 */
const SecondaryLabelAtom = (props: {
  label: string;
  style?: StyleProp<TextStyle>;
}) => {
  return <Text style={[styles.label, props.style]}>{props.label}</Text>;
};

export default SecondaryLabelAtom;

const styles = StyleSheet.create({
  label: {
    fontSize: 14,
  },
});
