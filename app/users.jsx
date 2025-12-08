import { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";
import { db } from "../src/firebase/firebaseConfig";
import { useRouter } from "expo-router";
import { useAuth } from "../src/context/AuthContext";

export default function Users() {
  const router = useRouter();
  const { role: currentRole } = useAuth();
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
    alert("התפקיד עודכן בהצלחה");

    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, role: newRole } : u))
    );
  };

  if (currentRole !== "admin") {
    return (
      <View style={styles.container}>
        <Text style={styles.noAccess}>אין לך הרשאה לצפות בדף זה.</Text>
        <TouchableOpacity onPress={() => router.replace("/dashboard")}>
          <Text style={styles.back}>↩ חזרה לדשבורד</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const roleLabelMap = {
    admin: "מנהל תחום",
    lawyer: "עורך דין",
    secretary: "מזכירה",
    intern: "מתמחה",
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>ניהול משתמשים</Text>

      {users.map((u) => (
        <View key={u.id} style={styles.userCard}>
          <Text style={styles.email}>{u.email}</Text>
          <Text style={styles.roleText}>
            תפקיד נוכחי: {roleLabelMap[u.role] || u.role}
          </Text>

          <View style={styles.row}>
            <TouchableOpacity
              style={styles.btn}
              onPress={() => changeRole(u.id, "intern")}
            >
              <Text style={styles.btnText}>מתמחה</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.btn}
              onPress={() => changeRole(u.id, "lawyer")}
            >
              <Text style={styles.btnText}>עורך דין</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.row}>
            <TouchableOpacity
              style={styles.btn}
              onPress={() => changeRole(u.id, "secretary")}
            >
              <Text style={styles.btnText}>מזכירה</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.btn, { backgroundColor: "#F59E0B" }]}
              onPress={() => changeRole(u.id, "admin")}
            >
              <Text style={styles.btnText}>מנהל תחום</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}

      <TouchableOpacity onPress={() => router.replace("/dashboard")}>
        <Text style={styles.back}>↩ חזרה לדשבורד</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const bg = "#050816";
const cardBg = "#111827";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: bg,
    padding: 20,
  },
  title: {
    color: "#ffffff",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "right",
  },
  userCard: {
    backgroundColor: cardBg,
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
  },
  email: {
    color: "#F9FAFB",
    fontSize: 16,
    textAlign: "right",
  },
  roleText: {
    color: "#D1D5DB",
    fontSize: 14,
    marginTop: 4,
    textAlign: "right",
  },
  row: {
    flexDirection: "row",
    marginTop: 10,
    justifyContent: "space-between",
  },
  btn: {
    backgroundColor: "#2563EB",
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 8,
    borderRadius: 8,
  },
  btnText: {
    color: "#ffffff",
    textAlign: "center",
    fontWeight: "600",
  },
  back: {
    color: "#60A5FA",
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
  },
  noAccess: {
    color: "#F87171",
    fontSize: 18,
    textAlign: "center",
    marginTop: 50,
  },
});
