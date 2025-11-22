import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import SuccessIconAtom from "../ui/atoms/SuccessIconAtom";
import SuccessLabelAtom from "../ui/atoms/SuccessLabelAtom";
import HorizontalSeparatorAtom from "../ui/atoms/HorizontalSeparatorAtom";
import WorkoutStatusMolecule from "../ui/molecules/WorkoutStatusMolecule";
import PrimaryButtonAtom from "../ui/atoms/PrimaryButtonAtom";
import { CategoryType, ExerciseType } from "../types";
import { PageEnum } from "../enums";
import useCategories from "../hooks/useCategories";

const FinishPage = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const category: CategoryType = route.params["category"];
  const exercises: ExerciseType[] = category.exercises ?? [];
  const { setAsComplete } = useCategories();
  const seconds = exercises.reduce(
    (acc: number, value: ExerciseType) => acc + value.duration,
    0
  );

  function handleBackToHomeClicked(): void {
    navigation.navigate(PageEnum.HOME_START);
  }

  useEffect(() => {
    setAsComplete(category);
  }, []);

  return (
    <View style={styles.container}>
      <View>
        <SuccessIconAtom />
        <SuccessLabelAtom label="Gratulacje!" subLabel="Ukończyłeś trening!" />
        <HorizontalSeparatorAtom />
        <WorkoutStatusMolecule
          exercises={exercises?.length}
          seconds={seconds}
        />
      </View>
      <PrimaryButtonAtom
        label="Strona główna"
        onClicked={handleBackToHomeClicked}
      />
    </View>
  );
};

export default FinishPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
  },
});
