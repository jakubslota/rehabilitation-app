import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { PageEnum } from "../enums";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";

const Stack = createNativeStackNavigator();

const AuthNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name={PageEnum.AUTH_LOGIN} component={LoginPage} />
      <Stack.Screen name={PageEnum.AUTH_REGISTER} component={RegisterPage} />
    </Stack.Navigator>
  );
};

export default AuthNavigator;
