import { StyleSheet, View } from "react-native";
import LabelAtom from "../atoms/LabelAtom";
import LabelButtonAtom from "../atoms/LabelButtonAtom";

const HeaderMolecule = (props: {
  label: string;
  buttonLabel?: string;
  onPress?: () => void;
}) => {
  return (
    <View style={styles.container}>
      <LabelAtom label={props.label} />
      {props.buttonLabel && (
        <LabelButtonAtom label={props.buttonLabel} onClicked={props.onPress} />
      )}
    </View>
  );
};

export default HeaderMolecule;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
  },
});
