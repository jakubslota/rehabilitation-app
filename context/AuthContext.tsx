import React, { createContext, useState } from "react";
import { LoginFormType, ProfileContextType, ProfileType } from "../types";
import useProfileApi from "../api/useProfileApi";

export const AuthContext = createContext<ProfileContextType>({
  profile: {} as ProfileType,
  loadProfile: () => {},
  authenticate: (formdata: LoginFormType) => {},
  logout: () => {},
  isAuthenticated: false,
});

const AuthContextProvider = (props: { children: React.ReactNode }) => {
  const { getProfile, getAuth } = useProfileApi();
  const [profile, setProfile] = useState<ProfileType>({} as ProfileType);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  function loadProfile(
    email: string,
    onSuccess?: (profile: ProfileType) => void,
  ): void {
    getProfile(email, (profile: ProfileType) => {
      setProfile(profile);
      onSuccess?.(profile);
    });
  }

  function authenticate(formData: LoginFormType): void {
    getAuth(
      formData,
      (profile: ProfileType) => {
        setProfile(profile);
        setIsAuthenticated(true);
      },
      () => {},
    );
  }

  function logout(): void {
    setProfile({} as ProfileType);
    setIsAuthenticated(false);
  }

  return (
    <AuthContext.Provider
      value={{ profile, loadProfile, isAuthenticated, authenticate, logout }}
    >
      {props.children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;
