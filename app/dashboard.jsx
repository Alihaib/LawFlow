import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useAuth } from "../src/context/AuthContext";
import { logoutUser } from "../src/firebase/authFunctions";
import { useRouter } from "expo-router";

export default function Dashboard() {
  const { user, role, loading } = useAuth();
  const router = useRouter();

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={{ color: "white", fontSize: 20 }}>טוען...</Text>
      </View>
    );
  }

  const handleLogout = async () => {
    await logoutUser();
    router.replace("/login");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>

      <Text style={styles.info}>Email: {user?.email}</Text>
      <Text style={styles.info}>Role: {role}</Text>

      {/* כפתור ניהול משתמשים – רק למנהלים */}
      {role === "manager" && (
        <TouchableOpacity
          style={styles.manageButton}
          onPress={() => router.push("/users")}
        >
          <Text style={styles.manageText}>ניהול משתמשים</Text>
        </TouchableOpacity>
      )}

      {/* Logout */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>התנתק</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f0f0f",
    padding: 25,
  },

  title: {
    color: "white",
    fontSize: 34,
    fontWeight: "bold",
    marginBottom: 20,
  },

  info: {
    color: "#ddd",
    fontSize: 18,
    marginBottom: 10,
  },

  manageButton: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 10,
    marginVertical: 25,
  },

  manageText: {
    color: "white",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },

  logoutButton: {
    backgroundColor: "#d9534f",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },

  logoutText: {
    color: "white",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },
});
