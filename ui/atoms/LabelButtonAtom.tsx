import { StyleSheet, Text, Pressable } from "react-native";
import { ColorEnum } from "../../enums";

/**
 * Frame 26
 * Button for header usage
 * @param props
 * @returns
 */
const LabelButtonAtom = (props: { label: string; onClicked: () => void }) => {
  return (
    <Pressable onPress={props.onClicked}>
      <Text style={styles.label}>{props.label}</Text>
    </Pressable>
  );
};

export default LabelButtonAtom;

const styles = StyleSheet.create({
  label: {
    fontSize: 14,
    color: ColorEnum.ACCENT,
  },
});
