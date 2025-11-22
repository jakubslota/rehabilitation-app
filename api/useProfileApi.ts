import {
  QuerySnapshot,
  addDoc,
  collection,
  doc,
  getDocs,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import bcrypt from "react-native-bcrypt";
import {
  ChangePasswordFormType,
  EditProfileFormType,
  LoginFormType,
  ProfileType,
  RegisterFormType,
} from "../types";
import { DB } from "./api";
import CONFIG from "../config";

const SALT_ROUNDS = CONFIG.AUTH_CONFIG.SALT_ROUNDS;
const salt = bcrypt.genSaltSync(SALT_ROUNDS);

function verifyPassword(
  profile: ProfileType,
  password: string,
): boolean {
  return bcrypt.compareSync(password, profile.password);
}

function hashPassword(
  password: string,
): string {
  console.log(bcrypt);
  return bcrypt.hashSync(password, salt);
}

const useProfileApi = () => {
  function getAuth(
    data: LoginFormType,
    onSuccess: (data: ProfileType) => void,
    onError: () => void,
  ): void {
    const profilesRef = collection(DB, "profiles");
    const q = query(profilesRef, where("email", "==", data.email));
    getDocs(q).then((response: QuerySnapshot) => {
      if (response.empty) {
        onError();
      }

      response.forEach((row) => {
        const parsedData = row.data() as ProfileType;
        const isPasswordValid = verifyPassword(parsedData, data.password);

        if (isPasswordValid) {
          onSuccess(parsedData);
        } else {
          onError();
        }
      });
    });
  }

  function getProfile(
    email: string,
    onSuccess: (data: ProfileType) => void,
  ): void {
    const profilesRef = collection(DB, "profiles");
    const q = query(profilesRef, where("email", "==", email));
    getDocs(q).then((response: QuerySnapshot) => {
      response.forEach((row) => {
        const data = row.data() as ProfileType;
        onSuccess(data);
      });
    });
  }

  function putProfile(body: EditProfileFormType, onSuccess: () => void): void {
    const profilesRef = collection(DB, "profiles");
    const q = query(profilesRef, where("email", "==", body.oldEmail));
    getDocs(q).then((response: QuerySnapshot) => {
      response.forEach(({ id }) => {
        updateDoc(doc(profilesRef, id), {
          firstName: body.firstName,
          email: body.email,
        }).then(() => {
          onSuccess();
        });
      });
    });
  }

  function putPassword(
    body: ChangePasswordFormType,
    onSuccess: () => void,
  ): void {
    const profilesRef = collection(DB, "profiles");
    const q = query(profilesRef, where("email", "==", body.email));
    getDocs(q).then((response: QuerySnapshot) => {
      response.forEach(({ id }) => {
        const passwordBody = hashPassword(body.password);
        updateDoc(doc(profilesRef, id), {
          password: passwordBody,
        }).then(() => {
          onSuccess();
        });
      });
    });
  }

  function postProfile(
    body: RegisterFormType,
    onSuccess: () => void,
  ): void {
    const passwordBody = hashPassword(body.password);
    const profilesRef = collection(DB, "profiles");

    addDoc(profilesRef, {
      id: String(Math.random()).replace("0.", ""),
      firstName: body.firstName,
      email: body.email,
      password: passwordBody,
      finished: [],
      favorites: [],
    }).then(() => {
      onSuccess();
    });
  }

  return {
    putProfile,
    putPassword,
    getProfile,
    getAuth,
    postProfile,
  };
};

export default useProfileApi;
