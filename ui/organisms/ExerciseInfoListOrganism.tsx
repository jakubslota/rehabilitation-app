import { StyleSheet, View } from "react-native";
import VerticalScrollLayout from "../templates/layouts/VerticalScrollLayout";
import { ExerciseType } from "../../types";
import ExerciseInfoMolecule from "../molecules/ExerciseInfoMolecule";
import { AssetsImageEnum } from "../../enums";
import { EXERCISE_IMAGE } from "../../constants";

const ExerciseInfoListOrganism = (props: { exercises: ExerciseType[] }) => {
  function getImageAsset(name: string): AssetsImageEnum {
    return EXERCISE_IMAGE[name];
  }

  return (
    <View style={styles.container}>
      <VerticalScrollLayout>
        {props.exercises?.map((exercise: ExerciseType) => (
          <ExerciseInfoMolecule
            key={exercise.id}
            label={exercise.name}
            exerciseDuration={exercise.duration}
            imageSrc={getImageAsset(exercise.imageName)}
          />
        ))}
      </VerticalScrollLayout>
    </View>
  );
};

export default ExerciseInfoListOrganism;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
