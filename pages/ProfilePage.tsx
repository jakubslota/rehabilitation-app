import { useContext } from "react";
import { StyleSheet, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import PageLayout from "../ui/templates/layouts/PageLayout";
import LabelAtom from "../ui/atoms/LabelAtom";
import { AuthContext } from "../context/AuthContext";
import SecondaryLabelAtom from "../ui/atoms/SecondaryLabelAtom";
import ProfileButtonAtom from "../ui/atoms/ProfileButtonAtom";
import { AssetsImageEnum, PageEnum } from "../enums";
import ImageAtom from "../ui/atoms/ImageAtom";

const ProfilePage = () => {
  const authCtx = useContext(AuthContext);
  const navigation = useNavigation();

  const firstName: string = authCtx.profile.firstName;
  const email: string = authCtx.profile.email;

  function handleProfilePageChange(pageName: PageEnum): void {
    navigation.navigate(pageName);
  }

  return (
    <PageLayout style={styles.container} isLogoHidden>
      <View style={styles.avatarContainer}>
        <ImageAtom style={styles.avatar} src={AssetsImageEnum.LOGO} />
        <View style={styles.labels}>
          <LabelAtom label={firstName} />
          <SecondaryLabelAtom label={email} />
        </View>
      </View>
      <ProfileButtonAtom
        icon="person-outline"
        label="Edytuj profil"
        onPress={() => handleProfilePageChange(PageEnum.PROFILE_EDIT)}
      />
      <ProfileButtonAtom
        icon="key-outline"
        label="Zmień hasło"
        onPress={() => handleProfilePageChange(PageEnum.PROFILE_PASSWORD)}
      />
      <ProfileButtonAtom
        icon="bookmark-outline"
        label="Polityka prywatności"
        onPress={() => handleProfilePageChange(PageEnum.PROFILE_POLICY)}
      />
      <ProfileButtonAtom
        icon="exit-outline"
        label="Wyloguj"
        onPress={authCtx.logout}
      />
    </PageLayout>
  );
};

export default ProfilePage;

const styles = StyleSheet.create({
  container: {},
  avatarContainer: {
    width: "100%",
    height: 400,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 10,
    gap: 20,
  },
  avatar: {
    width: 300,
    height: 300,
    justifyContent: "flex-end",
  },
  labels: {
    justifyContent: "center",
    alignItems: "center",
  },
});
