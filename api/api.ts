import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { FIREBASE_CONFIG } from "../config/api.config";

const firebaseApp = initializeApp(FIREBASE_CONFIG);

export const DB = getFirestore(firebaseApp);