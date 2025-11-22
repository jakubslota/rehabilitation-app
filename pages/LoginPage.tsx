import { useNavigation } from "@react-navigation/native";
import { useContext, useState } from "react";
import { StyleSheet, View } from "react-native";
import { AssetsImageEnum, PageEnum } from "../enums";
import ImageAtom from "../ui/atoms/ImageAtom";
import FormHelper from "../helpers/FormHelper";
import { FormHelperElementType, LoginFormType } from "../types";
import PrimaryButtonAtom from "../ui/atoms/PrimaryButtonAtom";
import SecondaryButtonAtom from "../ui/atoms/SecondaryButtonAtom";
import { AuthContext } from "../context/AuthContext";

const LoginPage = () => {
  const authCtx = useContext(AuthContext);
  const navigation = useNavigation();
  const [formData, setFormData] = useState<LoginFormType>({} as LoginFormType);
  const [isValid, setIsValid] = useState(false);

  const elements: FormHelperElementType[] = [
    {
      label: "Email",
      name: "email",
      type: "text",
      value: null,
    },
    {
      label: "Hasło",
      name: "password",
      type: "password",
      value: null,
    },
  ];

  function handleLoginClicked(): void {
    authCtx.authenticate(formData);
  }

  function handleGoToRegisterClicked(): void {
    navigation.navigate(PageEnum.AUTH_REGISTER);
  }

  function handleFormDataChanged(data: LoginFormType): void {
    const emailValid = data.email?.includes("@");
    const passwordValid = !!data.password;

    const isFromValid = emailValid && passwordValid;

    setIsValid(isFromValid);
    setFormData(data);
  }

  return (
    <View style={styles.container}>
      <View>
        <View style={styles.logoContainer}>
          <ImageAtom
            style={styles.logo}
            imageStyle={styles.logoImage}
            src={AssetsImageEnum.LOGO}
          />
        </View>
        <FormHelper
          elements={elements}
          onFormChange={(data) => handleFormDataChanged(data as LoginFormType)}
        />
      </View>
      <View>
        <PrimaryButtonAtom
          label="Zaloguj"
          disabled={!isValid}
          onClicked={handleLoginClicked}
        />
        <SecondaryButtonAtom
          label="Utwórz konto"
          onPress={handleGoToRegisterClicked}
        />
      </View>
    </View>
  );
};

export default LoginPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    paddingVertical: 20,
  },
  logoContainer: {
    width: "100%",
    height: 400,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 300,
    height: 300,
    justifyContent: "center",
    alignItems: "center",
  },
  logoImage: {
    justifyContent: "center",
    alignItems: "center",
  },
});
