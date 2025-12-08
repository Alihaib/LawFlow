// src/firebase/userFunctions.js

import {
  collection,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "./firebaseConfig";

/**
 * שליפת כל המשתמשים מה-collection "users"
 * (מיועד למנהל בלבד)
 */
export async function getAllUsers() {
  try {
    const usersRef = collection(db, "users");
    const snap = await getDocs(usersRef);

    return snap.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    }));
  } catch (e) {
    console.log("Error loading all users:", e);
    return [];
  }
}

/**
 * עדכון תפקיד של משתמש לפי UID
 */
export async function updateUserRole(uid, newRole) {
  try {
    const ref = doc(db, "users", uid);
    await updateDoc(ref, { role: newRole });
    return true;
  } catch (e) {
    console.log("Error updating role:", e);
    throw e;
  }
}

/**
 * מחיקת משתמש מהמערכת (FireStore בלבד)
 * ⚠ אם אתה רוצה למחוק גם מה-Firebase Auth — תגיד לי ואוסיף פונקציה מיוחדת
 */
export async function deleteUserFromSystem(uid) {
  try {
    const ref = doc(db, "users", uid);
    await deleteDoc(ref);
    return true;
  } catch (e) {
    console.log("Error deleting user:", e);
    throw e;
  }
}
