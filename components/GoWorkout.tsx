import { StyleSheet, View } from "react-native";
import { useEffect, useState } from "react";
import ExerciseInfoMolecule from "../ui/molecules/ExerciseInfoMolecule";
import LabelAtom from "../ui/atoms/LabelAtom";
import SpinnerAtom from "../ui/atoms/SpinnerAtom";
import { EXERCISE_IMAGE } from "../constants";
import PrimaryButtonAtom from "../ui/atoms/PrimaryButtonAtom";
import SecondaryButtonAtom from "../ui/atoms/SecondaryButtonAtom";
import { ExerciseType } from "../types";

let timer: any = null;
let timeLeft = 10;

const GoWorkout = (props: {
  exercise: ExerciseType;
  onTimeout: () => void;
}) => {
  const [currentTimeLeft, setCurrentTimeLeft] = useState(
    props.exercise.duration
  );
  const [isPaused, setIsPaused] = useState(false);

  function stopTimer(): void {
    clearInterval(timer);
  }

  function handleTick(): void {
    if (timeLeft <= 0) {
      stopTimer();
      props.onTimeout();
    } else {
      timeLeft -= 1;
      setCurrentTimeLeft(timeLeft);
    }
  }

  function startTimer(): void {
    timer = setInterval(() => handleTick(), 1000);
  }

  function handlePauseClicked(): void {
    if (isPaused) {
      startTimer();
    } else {
      stopTimer();
    }
    setIsPaused((prev) => !prev);
  }

  useEffect(() => {
    timeLeft = props.exercise.duration;
    startTimer();

    return () => {
      stopTimer();
    };
  }, []);

  return (
    <View style={styles.container}>
      <ExerciseInfoMolecule
        exerciseDuration={props.exercise.duration}
        imageSrc={EXERCISE_IMAGE[props.exercise.imageName]}
        label={props.exercise.name}
      />
      <View style={styles.innerContainer}>
        <LabelAtom
          label={props.exercise.description}
          style={styles.nameLabel}
        />
        <SpinnerAtom
          maxValue={props.exercise.duration}
          value={currentTimeLeft}
          innerText={String(currentTimeLeft)}
        />
      </View>
      <View>
        <PrimaryButtonAtom
          label={isPaused ? "Wznów" : "Pauza"}
          onClicked={handlePauseClicked}
        />
        <SecondaryButtonAtom label="Pomiń" onPress={props.onTimeout} />
      </View>
    </View>
  );
};

export default GoWorkout;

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
    paddingHorizontal: 30,
    paddingVertical: 0,
    fontSize: 14,
  },
});
