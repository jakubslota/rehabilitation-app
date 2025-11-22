import { useNavigation } from "@react-navigation/native";
import { StyleSheet, View } from "react-native";
import CategoriesListOrganism from "../ui/organisms/CategoriesListOrganism";
import { CategoryType } from "../types";
import useCategories from "../hooks/useCategories";
import { PageEnum } from "../enums";

const AllCategoriesPage = () => {
  const navigation = useNavigation();
  const { categories, toggleFavorite } = useCategories();

  function handleCategoryClicked(category: CategoryType): void {
    navigation.navigate(PageEnum.EXERCISES, {
      category,
    });
  }

  return (
    <View style={styles.container}>
      <CategoriesListOrganism
        categories={categories}
        onFavClicked={toggleFavorite}
        onPress={handleCategoryClicked}
      />
    </View>
  );
};

export default AllCategoriesPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
