import { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { StyleSheet, View } from "react-native";
import ImageAtom from "../ui/atoms/ImageAtom";
import FormHelper from "../helpers/FormHelper";
import PrimaryButtonAtom from "../ui/atoms/PrimaryButtonAtom";
import SecondaryButtonAtom from "../ui/atoms/SecondaryButtonAtom";
import { AssetsImageEnum, PageEnum } from "../enums";
import { FormHelperElementType, RegisterFormType } from "../types";
import useProfile from "../hooks/useProfile";

const RegisterPage = (props: {}) => {
  const { register } = useProfile();
  const navigation = useNavigation();
  const [formData, setFormData] = useState<RegisterFormType>(
    {} as RegisterFormType
  );
  const [isValid, setIsValid] = useState(false);

  const elements: FormHelperElementType[] = [
    {
      label: "Email",
      name: "email",
      type: "text",
      value: null,
    },
    {
      label: "Imię",
      name: "firstName",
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

  function handleRegisterClicked(): void {
    register(formData, () => {
      navigation.navigate(PageEnum.AUTH_LOGIN);
    });
  }

  function handleGoToLoginClicked(): void {
    navigation.navigate(PageEnum.AUTH_LOGIN);
  }

  function handleFormDataChanged(data: RegisterFormType): void {
    const emailValid = data.email?.includes("@");
    const passwordValid = !!data.password;
    const isPasswordLengthValid = data.password?.length >= 8;
    const firstName = !!data.firstName;

    const isFromValid =
      emailValid && passwordValid && firstName && isPasswordLengthValid;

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
          onFormChange={(data) =>
            handleFormDataChanged(data as RegisterFormType)
          }
        />
      </View>
      <View>
        <PrimaryButtonAtom
          label="Utwórz konto"
          disabled={!isValid}
          onClicked={handleRegisterClicked}
        />
        <SecondaryButtonAtom
          label="Przejdź do logowania"
          onPress={handleGoToLoginClicked}
        />
      </View>
    </View>
  );
};

export default RegisterPage;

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
    width: 250,
    height: 250,
    justifyContent: "center",
    alignItems: "center",
  },
});
