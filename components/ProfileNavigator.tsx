import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ProfilePage from "../pages/ProfilePage";
import { PageEnum } from "../enums";
import EditProfilePage from "../pages/EditProfilePage";
import ChangePasswordPage from "../pages/ChangePasswordPage";
import PolicyInfoPage from "../pages/PolicyInfoPage";

const ProfileStack = createNativeStackNavigator();

const ProfileNavigator = () => {
  return (
    <ProfileStack.Navigator>
      <ProfileStack.Screen
        name={PageEnum.PROFILE_START}
        component={ProfilePage}
        options={{
          headerShown: false,
        }}
      />
      <ProfileStack.Screen
        name={PageEnum.PROFILE_EDIT}
        component={EditProfilePage}
        options={{
          title: "Edytuj profil",
        }}
      />
      <ProfileStack.Screen
        name={PageEnum.PROFILE_PASSWORD}
        component={ChangePasswordPage}
        options={{
          title: "Zmień hasło",
        }}
      />
      <ProfileStack.Screen
        name={PageEnum.PROFILE_POLICY}
        component={PolicyInfoPage}
        options={{
          title: "Polityka prywatności",
        }}
      />
    </ProfileStack.Navigator>
  );
};

export default ProfileNavigator;
