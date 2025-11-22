import { StyleSheet, View, Text } from "react-native";
import { ColorEnum } from "../../enums";

const SuccessLabelAtom = (props: { label: string; subLabel?: string }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.mainLabel}>{props.label}</Text>
      <Text style={styles.secondaryLabel}>{props.subLabel}</Text>
    </View>
  );
};

export default SuccessLabelAtom;

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  mainLabel: {
    fontSize: 32,
    fontWeight: "bold",
    color: ColorEnum.ACCENT,
  },
  secondaryLabel: {
    fontSize: 14,
    color: ColorEnum.PRIMARY_TEXT,
  },
});
