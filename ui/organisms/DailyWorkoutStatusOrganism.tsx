import { StyleSheet, View } from "react-native";
import SpinnerStatusMolecule from "../molecules/SpinnerStatusMolecule";
import CONFIG from "../../config";

const DailyWorkoutStatusOrganism = (props: {
  exercises: number;
  minutes: number;
}) => {
  return (
    <View style={styles.container}>
      <SpinnerStatusMolecule
        label="Ćwiczenia"
        maxValue={CONFIG.EXERCISES_CONFIG.dailyMaxCount}
        value={props.exercises}
      />
      <SpinnerStatusMolecule
        label="Minuty"
        maxValue={CONFIG.EXERCISES_CONFIG.dailyMaxDuration}
        value={props.minutes}
      />
    </View>
  );
};

export default DailyWorkoutStatusOrganism;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
  },
});
