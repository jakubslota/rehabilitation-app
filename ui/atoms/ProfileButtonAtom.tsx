import { StyleSheet, View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

/**
 * Button for navigation in profile page
 * @param props
 * @returns
 */
const ProfileButtonAtom = (props: {
  icon: string;
  label: string;
  onPress: () => void;
}) => {
  return (
    <View style={styles.container}>
      <Pressable
        android_ripple={{ color: "#ccc" }}
        style={styles.pressable}
        onPress={props.onPress}
      >
        <Ionicons size={30} name={props.icon} />
        <Text style={styles.label}>{props.label}</Text>
      </Pressable>
    </View>
  );
};

export default ProfileButtonAtom;

const styles = StyleSheet.create({
  container: {
    borderRadius: 50,
    overflow: "hidden",
  },
  pressable: {
    flexDirection: "row",
    gap: 16,
    padding: 16,
  },
  label: {
    fontSize: 20,
  },
});
