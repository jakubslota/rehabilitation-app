import { useContext } from "react";
import useProfileApi from "../api/useProfileApi";
import {
  ChangePasswordFormType,
  EditProfileFormType,
  RegisterFormType,
} from "../types";
import { AuthContext } from "../context/AuthContext";

const useProfile = () => {
  const { putProfile, putPassword, postProfile } = useProfileApi();
  const authCtx = useContext(AuthContext);
  const profile = authCtx.profile;

  function register(formData: RegisterFormType, onSuccess: () => void): void {
    postProfile(formData, onSuccess);
  }

  function editProfile(
    formData: EditProfileFormType,
    onSuccess: () => void,
  ): void {
    putProfile(formData, onSuccess);
  }

  function changePassword(
    formData: ChangePasswordFormType,
    onSuccess: () => void,
  ): void {
    putPassword(formData, onSuccess);
  }

  return {
    profile,
    editProfile,
    changePassword,
    register,
  };
};

export default useProfile;