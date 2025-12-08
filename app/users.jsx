import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { useEffect, useState } from "react";
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";
import { db } from "../src/firebase/firebaseConfig";
import { useRouter } from "expo-router";
import { useAuth } from "../src/context/AuthContext";
import { colors } from "../src/styles/theme";

export default function Users() {
  const router = useRouter();
  const { role: currentRole } = useAuth();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (currentRole !== "admin") return;
    async function loadUsers() {
      const snap = await getDocs(collection(db, "users"));
      const arr = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setUsers(arr);
    }
    loadUsers();
  }, [currentRole]);

  const changeRole = async (id, newRole) => {
    await updateDoc(doc(db, "users", id), { role: newRole });
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, role: newRole } : u))
    );
  };

  if (currentRole !== "admin") {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={styles.noAccess}>אין לך הרשאה לצפות בדף זה.</Text>
        <TouchableOpacity onPress={() => router.replace("/dashboard")}>
          <Text style={styles.back}>↩ חזרה לדשבורד</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const roleLabelMap = {
    admin: "מנהל תחום",
    lawyer: "עורך דין",
    secretary: "מזכירה",
    intern: "מתמחה",
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <Text style={styles.header}>ניהול משתמשים</Text>

        {users.map((u) => (
          <View key={u.id} style={styles.card}>
            <Text style={styles.email}>{u.email}</Text>
            <Text style={styles.role}>
              תפקיד נוכחי: {roleLabelMap[u.role] || u.role}
            </Text>

            <View style={styles.rolesRow}>
              <TouchableOpacity
                style={[
                  styles.roleButton,
                  u.role === "intern" && styles.activeRole,
                ]}
                onPress={() => changeRole(u.id, "intern")}
              >
                <Text style={styles.roleButtonText}>מתמחה</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.roleButton,
                  u.role === "lawyer" && styles.activeRole,
                ]}
                onPress={() => changeRole(u.id, "lawyer")}
              >
                <Text style={styles.roleButtonText}>עורך דין</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.rolesRow}>
              <TouchableOpacity
                style={[
                  styles.roleButton,
                  u.role === "secretary" && styles.activeRole,
                ]}
                onPress={() => changeRole(u.id, "secretary")}
              >
                <Text style={styles.roleButtonText}>מזכירה</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.roleButton,
                  u.role === "admin" && styles.activeRoleAdmin,
                ]}
                onPress={() => changeRole(u.id, "admin")}
              >
                <Text style={styles.roleButtonText}>מנהל תחום</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        <TouchableOpacity onPress={() => router.replace("/dashboard")}>
          <Text style={styles.back}>↩ חזרה לדשבורד</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  header: {
    fontSize: 26,
    fontWeight: "bold",
    color: colors.primary,
    textAlign: "center",
    marginBottom: 20,
  },

  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 18,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: colors.border,
  },

  email: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.text,
    textAlign: "right",
  },

  role: {
    color: colors.textLight,
    fontSize: 14,
    textAlign: "right",
    marginBottom: 14,
  },

  rolesRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  roleButton: {
    backgroundColor: "#EEF2FF",
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 10,
    borderRadius: 10,
    flex: 1,
    marginHorizontal: 5,
  },

  roleButtonText: {
    color: colors.text,
    textAlign: "center",
    fontWeight: "600",
  },

  activeRole: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },

  activeRoleAdmin: {
    backgroundColor: colors.warning,
    borderColor: colors.warning,
  },

  noAccess: {
    color: colors.danger,
    fontSize: 18,
    textAlign: "center",
    marginTop: 50,
  },

  back: {
    color: colors.primaryLight,
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
  },
});
