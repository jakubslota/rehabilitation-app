import { useContext } from "react";
import { StyleSheet, View } from "react-native";
import { CategoryType } from "../../types";
import CategoryImageMolecule from "../molecules/CategoryImageMolecule";
import VerticalScrollLayout from "../templates/layouts/VerticalScrollLayout";
import { EXERCISE_IMAGE } from "../../constants";
import { AuthContext } from "../../context/AuthContext";

const CategoriesListOrganism = (props: {
  categories: CategoryType[];
  onFavClicked: (category: CategoryType) => void;
  onPress: (category: CategoryType) => void;
}) => {
  const authCtx = useContext(AuthContext);
  const favorites: string[] = authCtx.profile.favorites ?? [];

  function isFinished(category: CategoryType): boolean {
    const finished = authCtx.profile.finished ?? [];
    const currentDate = new Date();

    return Boolean(
      finished.find((f) => {
        const finishedDate = new Date(f.date.seconds * 1000);

        return (
          f.categoryId === category.id &&
          finishedDate.getFullYear() === currentDate.getFullYear() &&
          finishedDate.getMonth() === currentDate.getMonth() &&
          finishedDate.getDate() === currentDate.getDate()
        );
      })
    );
  }

  return (
    <View style={styles.container}>
      <VerticalScrollLayout>
        {props.categories?.map((category: CategoryType) => (
          <CategoryImageMolecule
            key={category.id}
            exercisesCount={category.exercises?.length ?? 0}
            imageSrc={EXERCISE_IMAGE[category.imageSrc]}
            name={category.name}
            isFav={favorites.includes(category.id)}
            isFinished={isFinished(category)}
            onFavClicked={() => props.onFavClicked(category)}
            onPress={() => props.onPress(category)}
          />
        ))}
      </VerticalScrollLayout>
    </View>
  );
};

export default CategoriesListOrganism;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
