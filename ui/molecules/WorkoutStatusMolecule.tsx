import { StyleSheet, View } from "react-native";
import StatusAtom from "../atoms/StatusAtom";
import VerticalSeparatorAtom from "../atoms/VerticalSeparatorAtom";

/**
 * Frame 41
 * eg. 10 workout, 340 cal, 10:00 minutes
 * @param props
 * @returns
 */
const WorkoutStatusMolecule = (props: {
  exercises: number;
  seconds: number;
}) => {
  const date: Date = new Date(props.seconds * 1000);
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();

  const minutesString = minutes < 10 ? `0${minutes}` : minutes;
  const secondsString = seconds < 10 ? `0${seconds}` : seconds;
  const timeString = `${minutesString}:${secondsString}`;

  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <StatusAtom label="Ćwiczenia" value={String(props.exercises)} />
        <VerticalSeparatorAtom />
        <StatusAtom label="Czas" value={timeString} />
      </View>
    </View>
  );
};

export default WorkoutStatusMolecule;

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    margin: 10,
  },
  innerContainer: {
    flexDirection: "row",
    gap: 10,
    justifyContent: "space-between",
  },
});
