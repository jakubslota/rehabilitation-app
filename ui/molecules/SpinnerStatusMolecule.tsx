import { StyleSheet, View } from "react-native";
import SpinnerAtom from "../atoms/SpinnerAtom";
import SecondaryLabelAtom from "../atoms/SecondaryLabelAtom";

const SpinnerStatusMolecule = (props: {
  value: number;
  maxValue: number;
  label: string;
}) => {
  return (
    <View style={styles.container}>
      <SpinnerAtom
        innerText={String(props.value)}
        value={props.value}
        maxValue={props.maxValue}
      />
      <SecondaryLabelAtom label={props.label} />
    </View>
  );
};

export default SpinnerStatusMolecule;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
});
