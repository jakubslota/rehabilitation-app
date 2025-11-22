import { StyleSheet, View, TextInput, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ColorEnum } from "../../enums";

const TextInputAtom = (props: {
  value?: string;
  placeholder?: string;
  onValueChange: (value: string) => void;
  leftIcon?: string;
  rightIcon?: string;
  onRightIconClicked?: () => void;
  type?: string;
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.innerContainerLeft}>
        {props.leftIcon ? <Ionicons size={32} name={props.leftIcon} /> : null}
        <TextInput
          style={styles.label}
          value={props.value}
          placeholder={props.placeholder}
          onChangeText={props.onValueChange}
          secureTextEntry={props.type === "password"}
        />
      </View>
      <View style={styles.innerContainerRight}>
        {props.rightIcon && (
          <Pressable
            style={styles.rightIconPressable}
            onPress={props.onRightIconClicked}
            android_ripple={{ color: "#ccc" }}
          >
            <Ionicons size={32} name={props.rightIcon} />
          </Pressable>
        )}
      </View>
    </View>
  );
};

export default TextInputAtom;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: ColorEnum.SECONDARY_BACKGROUND,
    borderRadius: 10,
    gap: 10,
    justifyContent: "center",
    overflow: "hidden",
    margin: 10,
  },
  innerContainerLeft: {
    flex: 1,
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 14,
    alignItems: "center",
  },
  innerContainerRight: {
    width: 54,
  },
  rightIconPressable: {
    flex: 1,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: 14,
    paddingVertical: 12,
    color: ColorEnum.SECONDARY_TEXT,
  },
});
