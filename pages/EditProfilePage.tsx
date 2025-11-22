import { useNavigation } from "@react-navigation/native";
import { useContext, useState } from "react";
import { View } from "react-native";
import FormHelper from "../helpers/FormHelper";
import { EditProfileFormType, FormHelperElementType } from "../types";
import PrimaryButtonAtom from "../ui/atoms/PrimaryButtonAtom";
import useProfile from "../hooks/useProfile";
import { AuthContext } from "../context/AuthContext";
import { PageEnum } from "../enums";

const EditProfilePage = () => {
  const navigation = useNavigation();
  const { editProfile } = useProfile();
  const authCtx = useContext(AuthContext);
  const [formData, setFormData] = useState<EditProfileFormType>();
  const [isValid, setIsValid] = useState(false);

  const formElements: FormHelperElementType[] = [
    {
      name: "firstName",
      label: "Imię",
      type: "text",
      value: authCtx.profile.firstName,
    },
    {
      name: "email",
      label: "Email",
      type: "text",
      value: authCtx.profile.email,
    },
  ];

  function handleOnFormChange(data: unknown): void {
    const formData: EditProfileFormType = data as EditProfileFormType;

    setIsValid(formData.email.includes("@"));
    setFormData(formData);
  }

  function handleFormSubmit(): void {
    editProfile(
      {
        email: formData?.email ?? "",
        firstName: formData?.firstName ?? "",
        oldEmail: authCtx.profile.email,
      },
      () => {
        authCtx.loadProfile(authCtx.profile.email);
        navigation.navigate(PageEnum.PROFILE_START);
      }
    );
  }

  return (
    <View>
      <FormHelper elements={formElements} onFormChange={handleOnFormChange} />
      <PrimaryButtonAtom
        label="Zapisz"
        disabled={!isValid}
        onClicked={handleFormSubmit}
      />
    </View>
  );
};

export default EditProfilePage;
