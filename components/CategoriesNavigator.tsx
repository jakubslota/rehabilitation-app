import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomePage from "../pages/HomePage";
import { PageEnum } from "../enums";
import AllCategoriesPage from "../pages/AllCategoriesPage";
import ExercisesPage from "../pages/ExerciesPage";
import AllExercisesPage from "../pages/AllExerciesPage";
import ReadyPage from "../pages/ReadyPage";
import FinishPage from "../pages/FinishPage";
import GoPage from "../pages/GoPage";

const CategoriesStack = createNativeStackNavigator();

const CategoriesNavigator = () => {
  return (
    <CategoriesStack.Navigator>
      <CategoriesStack.Screen
        name={PageEnum.HOME_START}
        component={HomePage}
        options={{
          headerShown: false,
        }}
      />
      <CategoriesStack.Screen
        name={PageEnum.HOME_ALL}
        component={AllCategoriesPage}
        options={{
          headerTitle: "Kategorie",
        }}
      />
      <CategoriesStack.Screen
        name={PageEnum.EXERCISES}
        component={ExercisesPage}
        options={{
          title: "Ćwiczenia",
        }}
      />
      <CategoriesStack.Screen
        name={PageEnum.EXERCISES_ALL}
        component={AllExercisesPage}
        options={{
          title: "Ćwiczenia",
        }}
      />
      <CategoriesStack.Screen
        name={PageEnum.EXERCISES_READY}
        component={ReadyPage}
        options={{
          headerShown: false,
        }}
      />
      <CategoriesStack.Screen
        name={PageEnum.EXERCISES_GO}
        component={GoPage}
        options={{
          headerShown: false,
        }}
      />
      <CategoriesStack.Screen
        name={PageEnum.EXERCISES_FINISH}
        component={FinishPage}
        options={{
          title: "",
        }}
      />
    </CategoriesStack.Navigator>
  );
};

export default CategoriesNavigator;
