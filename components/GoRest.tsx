import { StyleSheet, View } from "react-native";
import { useEffect, useState } from "react";
import ExerciseInfoMolecule from "../ui/molecules/ExerciseInfoMolecule";
import { EXERCISE_IMAGE } from "../constants";
import LabelAtom from "../ui/atoms/LabelAtom";
import { ExerciseType } from "../types";
import TimerAtom from "../ui/atoms/TimerAtom";
import PrimaryButtonAtom from "../ui/atoms/PrimaryButtonAtom";

let timer: any = null;
let timeLeft = 10;

const GoRest = (props: { exercise: ExerciseType; onTimeout: () => void }) => {
  const [currentTimeLeft, setCurrentTimeLeft] = useState(10);

  function handleTick(): void {
    if (timeLeft <= 0) {
      clearInterval(timer);
      props.onTimeout();
    } else {
      timeLeft -= 1;
      setCurrentTimeLeft(timeLeft);
    }
  }

  useEffect(() => {
    timeLeft = 10;
    timer = setInterval(() => handleTick(), 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <View style={styles.container}>
      <View>
        <LabelAtom label="Następne ćwiczenie" style={styles.nameLabel} />
        <ExerciseInfoMolecule
          exerciseDuration={props.exercise.duration}
          imageSrc={EXERCISE_IMAGE[props.exercise.imageName]}
          label={props.exercise.name}
        />
      </View>
      <LabelAtom label="Przerwa" style={styles.nameLabel} />
      <TimerAtom seconds={currentTimeLeft} />
      <PrimaryButtonAtom label="Pomiń przerwę" onClicked={props.onTimeout} />
    </View>
  );
};

export default GoRest;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 30,
    justifyContent: "space-between",
  },
  innerContainer: {
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
  },
  nameLabel: {
    textAlign: "center",
    fontSize: 30,
  },
});
