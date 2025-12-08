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
import { db } from "./firebaseConfig";

// יצירת משימה חדשה
export async function createTask({
  title,
  description,
  priority,
  dueDate,
  createdBy,
  createdByRole,
  assignedTo,
}) {
  const tasksRef = collection(db, "tasks");
  const docRef = await addDoc(tasksRef, {
    title,
    description,
    priority,
    status: "open",
    dueDate: dueDate ? Timestamp.fromDate(new Date(dueDate)) : null,
    createdAt: Timestamp.now(),
    createdBy,
    createdByRole,
    assignedTo,
  });

  return docRef.id;
}

// טעינת משימות לפי תפקיד
export async function getTasksForUser({ role, uid }) {
  const tasksRef = collection(db, "tasks");
  let q;

  if (role === "admin") {
    // מנהל רואה הכל
    q = query(tasksRef, orderBy("createdAt", "desc"));
  } else if (role === "lawyer" || role === "intern" || role === "secretary") {
    // תפקידים אחרים – רואים מה שהוקצה להם
    q = query(
      tasksRef,
      where("assignedTo", "==", uid),
      orderBy("createdAt", "desc")
    );
  } else {
    // בלי role – לא נטען כלום
    return [];
  }

  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
  }));
}
