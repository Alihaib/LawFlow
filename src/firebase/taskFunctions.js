// src/firebase/taskFunctions.js

import {
  collection,
  addDoc,
  query,
  where,
  orderBy,
  getDocs,
  Timestamp,
} from "firebase/firestore";
import { db, auth } from "./firebaseConfig";

/**
 * יצירת משימה חדשה (מבוסס EMAIL)
 */
export async function createTask({
  title,
  description,
  priority,
  dueDate,
  assignedToEmail,
}) {
  const user = auth.currentUser;
  if (!user) throw new Error("אין משתמש מחובר");

  const tasksRef = collection(db, "tasks");

  const docRef = await addDoc(tasksRef, {
    title,
    description,
    priority,
    status: "open",

    createdByEmail: user.email,
    assignedToEmail: assignedToEmail,

    createdAt: Timestamp.now(),
    dueDate: dueDate ? Timestamp.fromDate(new Date(dueDate)) : null,
  });

  return docRef.id;
}

/**
 * טעינת משימות שהוקצו למשתמש + משימות שהוא יצר
 */
export async function getTasksForUser(email) {
  if (!email) return [];

  const tasksRef = collection(db, "tasks");

  // משימות שהוקצו למשתמש
  const qAssigned = query(
    tasksRef,
    where("assignedToEmail", "==", email),
    orderBy("createdAt", "desc")
  );

  // משימות שהמשתמש יצר
  const qCreated = query(
    tasksRef,
    where("createdByEmail", "==", email),
    orderBy("createdAt", "desc")
  );

  const [snapAssigned, snapCreated] = await Promise.all([
    getDocs(qAssigned),
    getDocs(qCreated),
  ]);

  const assigned = snapAssigned.docs.map((d) => ({ id: d.id, ...d.data() }));
  const created = snapCreated.docs.map((d) => ({ id: d.id, ...d.data() }));

  // איחוד + הסרת כפילויות
  const combined = [...assigned, ...created];
  const unique = Array.from(new Map(combined.map((t) => [t.id, t])).values());

  return unique;
}
