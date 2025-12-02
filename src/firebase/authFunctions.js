import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";
import { setDoc, doc } from "firebase/firestore";
import { auth, db } from "./firebaseConfig";

// הרשמה
export async function registerUser(email, password) {
  const userCred = await createUserWithEmailAndPassword(auth, email, password);

  await setDoc(doc(db, "users", userCred.user.uid), {
    email,
    role: "intern",
    createdAt: Date.now()
  });

  return userCred;
}

// התחברות
export function loginUser(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

// יציאה
export function logoutUser() {
  return signOut(auth);
}
