import { StyleSheet, View } from "react-native";
import { Circle } from "react-native-progress";
import { ColorEnum } from "../../enums";

const SpinnerAtom = (props: {
  value: number;
  innerText?: string;
  indeterminate?: boolean;
  maxValue: number;
}) => {
  return (
    <View style={styles.container}>
      <Circle
        progress={props?.value ? props.value / props.maxValue : 0}
        size={100}
        indeterminate={props.indeterminate}
        color={ColorEnum.ACCENT}
        thickness={props?.value && props?.value > 0 ? 10 : 0}
        showsText={true}
        formatText={() => props.innerText}
        borderWidth={props.indeterminate ? 10 : 0}
        strokeCap="round"
      />
    </View>
  );
};

export default SpinnerAtom;

const styles = StyleSheet.create({
  container: {
    margin: 10,
  },
});
