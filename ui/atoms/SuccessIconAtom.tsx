import { StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ColorEnum } from "../../enums";

const SuccessIconAtom = () => {
  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <Ionicons size={100} style={styles.icon} name="checkmark" />
      </View>
    </View>
  );
};

export default SuccessIconAtom;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
  },
  innerContainer: {
    backgroundColor: ColorEnum.SUCCESS,
    borderRadius: 100,
    width: 150,
    height: 150,
    elevation: 8,
    shadowColor: ColorEnum.SUCCESS,
    justifyContent: "center",
    alignItems: "center",
  },
  icon: {
    color: ColorEnum.PRIMARY_BACKGROUND,
    height: 100,
    width: 100,
  },
});
