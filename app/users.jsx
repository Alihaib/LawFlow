import { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";
import { db } from "../src/firebase/firebaseConfig";
import { useRouter } from "expo-router";

export default function Users() {
  const router = useRouter();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function loadUsers() {
      const snap = await getDocs(collection(db, "users"));
      const arr = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setUsers(arr);
    }
    loadUsers();
  }, []);

  const changeRole = async (id, newRole) => {
    await updateDoc(doc(db, "users", id), {
      role: newRole,
    });

    alert("Role updated!");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ניהול משתמשים</Text>

      {users.map((u) => (
        <View key={u.id} style={styles.userCard}>
          <Text style={styles.email}>{u.email}</Text>
          <Text style={styles.role}>Role: {u.role}</Text>

          <View style={styles.row}>
            <TouchableOpacity
              style={styles.btn}
              onPress={() => changeRole(u.id, "intern")}
            >
              <Text style={styles.btnText}>Intern</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.btn}
              onPress={() => changeRole(u.id, "lawyer")}
            >
              <Text style={styles.btnText}>Lawyer</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.btn}
              onPress={() => changeRole(u.id, "manager")}
            >
              <Text style={styles.btnText}>Manager</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}

      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.back}>↩ חזרה</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f0f0f",
    padding: 20,
  },
  title: {
    color: "white",
    fontSize: 28,
    marginBottom: 20,
  },
  userCard: {
    backgroundColor: "#1a1a1a",
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
  },
  email: { color: "white", fontSize: 16 },
  role: { color: "#bbb", marginTop: 5 },
  row: {
    flexDirection: "row",
    marginTop: 10,
    justifyContent: "space-between",
  },
  btn: {
    backgroundColor: "#007bff",
    padding: 10,
    borderRadius: 6,
  },
  btnText: {
    color: "white",
    fontWeight: "bold",
  },
  back: {
    color: "#4da6ff",
    textAlign: "center",
    marginTop: 20,
  },
});
