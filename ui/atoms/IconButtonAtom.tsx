import { StyleSheet, Pressable, StyleProp, ViewStyle } from "react-native";
import { Ionicons } from "@expo/vector-icons";

/**
 * Frame 26
 * Category icons
 * @param props
 * @returns
 */
const IconButtonAtom = (props: {
  name: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}) => {
  return (
    <Pressable style={[styles.container, props.style]} onPress={props.onPress}>
      <Ionicons name={props.name} color="#fff" size={20} />
    </Pressable>
  );
};

export default IconButtonAtom;

const styles = StyleSheet.create({
  container: {
    width: 20,
  },
});
