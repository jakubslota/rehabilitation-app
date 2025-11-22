import { StyleSheet, View } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useState } from "react";
import { CategoryType, ExerciseType } from "../types";
import GoWorkout from "../components/GoWorkout";
import GoRest from "../components/GoRest";
import { PageEnum } from "../enums";

const GoPage = (props: {}) => {
  const navigation = useNavigation();
  const route = useRoute();

  const category: CategoryType = route.params["category"];
  const exercises: ExerciseType[] = route.params["exercises"];

  const [mode, setMode] = useState<"workout" | "rest">("workout");
  const [index, setIndex] = useState(0);
  const [exercise, setExercise] = useState<ExerciseType>(exercises[0]);

  function handleExerciseTimeout(): void {
    const nextIndex: number = index + 1;
    const nextExercise: ExerciseType = exercises[nextIndex];

    if (!nextExercise) {
      navigation.navigate(PageEnum.EXERCISES_FINISH, {
        category,
        exercises,
      });
      return;
    }

    setMode("rest");
    setIndex(nextIndex);
    setExercise(nextExercise);
  }

  function handleRestTimeout(): void {
    setMode("workout");
  }

  return (
    <View style={styles.container}>
      {mode === "workout" && (
        <GoWorkout exercise={exercise} onTimeout={handleExerciseTimeout} />
      )}
      {mode === "rest" && (
        <GoRest exercise={exercise} onTimeout={handleRestTimeout} />
      )}
    </View>
  );
};

export default GoPage;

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
    fontSize: 30,
  },
});
