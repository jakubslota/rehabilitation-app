import { StyleSheet, View } from "react-native";
import { ColorEnum } from "../../enums";

const HorizontalSeparatorAtom = () => {
  return (
    <View style={styles.container}>
      <View style={styles.innerContainer} />
    </View>
  );
};

export default HorizontalSeparatorAtom;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    paddingVertical: 16,
  },
  innerContainer: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: ColorEnum.SECONDARY_TEXT,
  },
});
