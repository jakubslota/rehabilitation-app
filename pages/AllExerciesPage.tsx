import { useRoute } from "@react-navigation/native";
import { StyleSheet, View } from "react-native";
import { CategoryType, ExerciseType } from "../types";
import ExerciseInfoListOrganism from "../ui/organisms/ExerciseInfoListOrganism";

const AllExercisesPage = () => {
  const route = useRoute();
  const category: CategoryType = route.params["category"];
  const exercises: ExerciseType[] = category.exercises ?? [];

  return (
    <View style={styles.container}>
      <ExerciseInfoListOrganism exercises={exercises} />
    </View>
  );
};

export default AllExercisesPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
