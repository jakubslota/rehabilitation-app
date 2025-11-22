import { useContext, useEffect } from "react";
import { StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/core";
import PageLayout from "../ui/templates/layouts/PageLayout";
import TitleAtom from "../ui/atoms/TitleAtom";
import { AuthContext } from "../context/AuthContext";
import HeaderMolecule from "../ui/molecules/HeaderMolecule";
import HorizontalScrollLayout from "../ui/templates/layouts/HorizontalScrollLayout";
import { PageEnum } from "../enums";
import CategoryImageMolecule from "../ui/molecules/CategoryImageMolecule";
import { CategoryType } from "../types";
import CategoriesListOrganism from "../ui/organisms/CategoriesListOrganism";
import useCategories from "../hooks/useCategories";
import { EXERCISE_IMAGE } from "../constants";

const HomePage = () => {
  const authCtx = useContext(AuthContext);
  const navigation = useNavigation();
  const { categories, toggleFavorite } = useCategories();
  const username = authCtx.profile.firstName;

  function handleAllCategoriesClicked(): void {
    navigation.navigate(PageEnum.HOME_ALL);
  }

  function handleCategoryClicked(category: CategoryType): void {
    navigation.navigate(PageEnum.EXERCISES, {
      category,
    });
  }

  function isInFav(category: CategoryType): boolean {
    return authCtx.profile.favorites?.includes(category.id) ?? false;
  }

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

  useEffect(() => {
    authCtx.loadProfile(authCtx.profile.email);
  }, []);

  return (
    <PageLayout style={styles.container}>
      <TitleAtom label={`Witaj, ${username}`} />
      <HeaderMolecule label="Polecane" />
      <HorizontalScrollLayout style={styles.recomendationsContainer}>
        {categories?.map((category: CategoryType) => (
          <CategoryImageMolecule
            key={category.id}
            exercisesCount={category.exercises?.length ?? 0}
            imageSrc={EXERCISE_IMAGE[category.imageSrc]}
            isFav={isInFav(category)}
            isFinished={isFinished(category)}
            name={category.name}
            onPress={() => handleCategoryClicked(category)}
            onFavClicked={() => toggleFavorite(category)}
          />
        ))}
      </HorizontalScrollLayout>

      <HeaderMolecule
        label="Kategorie"
        buttonLabel="Wszystkie"
        onPress={handleAllCategoriesClicked}
      />
      <CategoriesListOrganism
        categories={categories}
        onFavClicked={toggleFavorite}
        onPress={handleCategoryClicked}
      />
    </PageLayout>
  );
};

export default HomePage;

const styles = StyleSheet.create({
  container: {},
  recomendationsContainer: {
    height: 180,
  },
});
