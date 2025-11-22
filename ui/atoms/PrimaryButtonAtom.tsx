import { StyleSheet, View, Text, Pressable } from "react-native";
import { ColorEnum } from "../../enums";

/**
 * Primary button with accent
 * @param props
 * @returns
 */
const PrimaryButtonAtom = (props: {
  label: string;
  disabled?: boolean;
  onClicked: () => void;
}) => {
  function handleOnPress(): void {
    if (props.disabled) {
      return;
    }

    props.onClicked();
  }

  return (
    <View style={styles.container}>
      <Pressable
        android_ripple={{ color: "#fff2" }}
        style={[styles.pressable, props.disabled && styles.disabled]}
        onPress={handleOnPress}
      >
        <Text style={styles.label}>{props.label}</Text>
      </Pressable>
    </View>
  );
};

export default PrimaryButtonAtom;

const styles = StyleSheet.create({
  container: {
    borderRadius: 50,
    overflow: "hidden",
    elevation: 8,
    shadowColor: ColorEnum.ACCENT,
    margin: 10,
  },
  pressable: {
    backgroundColor: ColorEnum.ACCENT,
    padding: 16,
  },
  disabled: {
    backgroundColor: ColorEnum.ACCENT_BACKGROUND,
  },
  label: {
    color: ColorEnum.ACCENT_TEXT,
    textAlign: "center",
  },
});
