import { useNavigation, useRoute } from "@react-navigation/native";
import { StyleSheet, View } from "react-native";
import { CategoryType, ExerciseType } from "../types";
import HeaderMolecule from "../ui/molecules/HeaderMolecule";
import ExerciseInfoListOrganism from "../ui/organisms/ExerciseInfoListOrganism";
import PrimaryButtonAtom from "../ui/atoms/PrimaryButtonAtom";
import TitleAtom from "../ui/atoms/TitleAtom";
import { PageEnum } from "../enums";

const ExercisesPage = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const category: CategoryType = route.params["category"];
  const exercises: ExerciseType[] = category.exercises ?? [];

  function handleStartClicked(): void {
    navigation.navigate(PageEnum.EXERCISES_READY, {
      category,
      exercises,
    });
  }

  function handleAllExercisesClicked(): void {
    navigation.navigate(PageEnum.EXERCISES_ALL, {
      category,
    });
  }

  return (
    <View style={styles.container}>
      <TitleAtom label={category.name} />
      <HeaderMolecule
        label="Ćwiczenia"
        buttonLabel="Wszystkie"
        onPress={handleAllExercisesClicked}
      />
      <ExerciseInfoListOrganism exercises={exercises} />
      <PrimaryButtonAtom label="Start" onClicked={handleStartClicked} />
    </View>
  );
};

export default ExercisesPage;

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    flex: 1,
  },
});
