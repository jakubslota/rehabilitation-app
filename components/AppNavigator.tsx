import { useContext } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { ColorEnum, PageEnum } from "../enums";
import FavoritesPage from "../pages/FavoritesPage";
import CategoriesNavigator from "./CategoriesNavigator";
import ProfileNavigator from "./ProfileNavigator";
import ProgressPage from "../pages/ProgressPage";
import { AuthContext } from "../context/AuthContext";
import AuthNavigator from "./AuthNavigator";

const Tab = createBottomTabNavigator();

const AppNavigator = () => {
  const authCtx = useContext(AuthContext);
  const isAuthenticated = authCtx.isAuthenticated;

  const AuthComponent = <AuthNavigator />;

  const NavigatorComponent = (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: ColorEnum.ACCENT,
        unmountOnBlur: true,
      }}
    >
      <Tab.Screen
        name={PageEnum.HOME}
        component={CategoriesNavigator}
        options={{
          title: "Główna",
          tabBarIcon: (icon) => (
            <Ionicons name="home-outline" color={icon.color} size={icon.size} />
          ),
        }}
      />
      <Tab.Screen
        name={PageEnum.FAVORITES}
        component={FavoritesPage}
        options={{
          title: "Ulubione",
          tabBarIcon: (icon) => (
            <Ionicons
              name="heart-outline"
              color={icon.color}
              size={icon.size}
            />
          ),
        }}
      />
      <Tab.Screen
        name={PageEnum.PROGRESS}
        component={ProgressPage}
        options={{
          title: "Postępy",
          tabBarIcon: (icon) => (
            <Ionicons
              name="analytics-outline"
              color={icon.color}
              size={icon.size}
            />
          ),
        }}
      />
      <Tab.Screen
        name={PageEnum.PROFILE}
        component={ProfileNavigator}
        options={{
          title: "Profil",
          tabBarIcon: (icon) => (
            <Ionicons
              name="person-outline"
              color={icon.color}
              size={icon.size}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );

  return (
    <NavigationContainer>
      {isAuthenticated ? NavigatorComponent : AuthComponent}
    </NavigationContainer>
  );
};

export default AppNavigator;
