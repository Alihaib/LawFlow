import { initializeApp } from "firebase/app";
import {
  initializeAuth,
  getReactNativePersistence
} from "firebase/auth";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAJRD47nfeUlKkNLWfe0htF6CeMEFbekIM",
  authDomain: "lawflow-860a6.firebaseapp.com",
  projectId: "lawflow-860a6",
  storageBucket: "lawflow-860a6.firebasestorage.app",
  messagingSenderId: "457597207718",
  appId: "1:457597207718:web:887930d52b34aef863e067"
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});

export const db = getFirestore(app);
