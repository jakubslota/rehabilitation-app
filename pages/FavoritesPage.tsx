import PageLayout from "../ui/templates/layouts/PageLayout";
import HeaderMolecule from "../ui/molecules/HeaderMolecule";
import CategoriesListOrganism from "../ui/organisms/CategoriesListOrganism";
import useCategories from "../hooks/useCategories";

const FavoritesPage = () => {
  const { favorites, toggleFavorite } = useCategories();

  return (
    <PageLayout>
      <HeaderMolecule label="Ulubione" />
      <CategoriesListOrganism
        categories={favorites}
        onFavClicked={toggleFavorite}
        onPress={() => {}}
      />
    </PageLayout>
  );
};

export default FavoritesPage;
