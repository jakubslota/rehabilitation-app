import { StyleSheet, View } from "react-native";
import { ColorEnum } from "../../enums";

const VerticalSeparatorAtom = () => {
  return (
    <View style={styles.container}>
      <View style={styles.innerContainer} />
    </View>
  );
};

export default VerticalSeparatorAtom;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  innerContainer: {
    flex: 1,
    borderLeftWidth: 1,
    borderLeftColor: ColorEnum.SECONDARY_TEXT,
  },
});
