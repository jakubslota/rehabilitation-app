import { useContext, useState } from "react";
import { View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import FormHelper from "../helpers/FormHelper";
import { ChangePasswordFormType, FormHelperElementType } from "../types";
import PrimaryButtonAtom from "../ui/atoms/PrimaryButtonAtom";
import useProfile from "../hooks/useProfile";
import { PageEnum } from "../enums";
import { AuthContext } from "../context/AuthContext";

const ChangePasswordPage = () => {
  const authCtx = useContext(AuthContext);
  const navigation = useNavigation();
  const { changePassword } = useProfile();
  const [formData, setFormData] = useState<ChangePasswordFormType>();
  const [isValid, setIsValid] = useState(false);

  const elements: FormHelperElementType[] = [
    {
      label: "Hasło",
      name: "password",
      type: "password",
      value: "",
    },
    {
      label: "Powtórz hasło",
      name: "secondPassword",
      type: "password",
      value: "",
    },
  ];

  function handleFormChanged(data: unknown): void {
    const currentformData: ChangePasswordFormType =
      data as ChangePasswordFormType;

    const arePasswordsEquals =
      currentformData.password === currentformData.secondPassword;
    const isLengthValid = currentformData.password.length >= 8;

    setIsValid(arePasswordsEquals && isLengthValid);
    setFormData(currentformData);
  }

  function handleOnSave(): void {
    changePassword(
      {
        password: formData!.password,
        email: authCtx.profile.email,
        secondPassword: formData!.secondPassword,
      },
      () => {
        navigation.navigate(PageEnum.PROFILE_START);
      }
    );
  }

  return (
    <View>
      <FormHelper elements={elements} onFormChange={handleFormChanged} />
      <PrimaryButtonAtom
        label="Zapisz"
        disabled={!isValid}
        onClicked={handleOnSave}
      />
    </View>
  );
};

export default ChangePasswordPage;
