import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useAuth } from "../src/context/AuthContext";
import { logoutUser } from "../src/firebase/authFunctions";

export default function Dashboard() {
  const { user, role, loading } = useAuth();
  const router = useRouter();

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={{ color: "white", fontSize: 20 }}>טוען נתוני משתמש...</Text>
      </View>
    );
  }

  const handleLogout = async () => {
    await logoutUser();
    router.replace("/login");
  };

  const roleLabelMap = {
    admin: "מנהל תחום (Admin)",
    lawyer: "עורך דין",
    secretary: "מזכירה",
    intern: "מתמחה",
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.headerTitle}>לוח הבקרה – LawFlow</Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>פרטי משתמש</Text>
        <Text style={styles.label}>אימייל:</Text>
        <Text style={styles.value}>{user?.email}</Text>

        <Text style={styles.label}>תפקיד במערכת:</Text>
        <Text style={styles.value}>{roleLabelMap[role] || "לא הוגדר"}</Text>
      </View>

      {/* כרטיס פעולות לפי תפקיד */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>פעולות מהירות</Text>

        {role === "admin" && (
          <>
            <Text style={styles.actionText}>▪ צפייה וניהול כל המשתמשים במערכת</Text>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => router.push("/users")}
            >
              <Text style={styles.primaryButtonText}>ניהול משתמשים</Text>
            </TouchableOpacity>
          </>
        )}

        {role === "lawyer" && (
          <>
            <Text style={styles.actionText}>▪ צפייה בתיקים פתוחים והקצאת משימות למתמחים</Text>
            <Text style={styles.actionText}>▪ עדכון סטטוס תיקים ויצירת משימות חדשות</Text>
          </>
        )}

        {role === "secretary" && (
          <>
            <Text style={styles.actionText}>▪ קבלת פניות מלקוחות וניהול לידים</Text>
            <Text style={styles.actionText}>▪ הפניית לקוחות לעורכי הדין הרלוונטיים</Text>
          </>
        )}

        {role === "intern" && (
          <>
            <Text style={styles.actionText}>▪ צפייה במשימות שהוקצו לך</Text>
            <Text style={styles.actionText}>▪ העלאת מסמכים ואישורי ביצוע</Text>
          </>
        )}
                <TouchableOpacity 
          style={styles.primaryButton}
          onPress={() => router.push("/tasks")}
        >
          <Text style={styles.primaryButtonText}>מעבר למשימות</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>התנתקות מהמערכת</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const bg = "#050816";
const cardBg = "#111827";
const primary = "#4C6FFF";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: bg,
    padding: 20,
  },
  headerTitle: {
    color: "#ffffff",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "right",
  },
  card: {
    backgroundColor: cardBg,
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
  },
  sectionTitle: {
    color: "#E5E7EB",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "right",
  },
  label: {
    color: "#9CA3AF",
    fontSize: 14,
    marginTop: 8,
    textAlign: "right",
  },
  value: {
    color: "#F9FAFB",
    fontSize: 16,
    marginTop: 2,
    textAlign: "right",
  },
  actionText: {
    color: "#D1D5DB",
    fontSize: 14,
    marginTop: 6,
    textAlign: "right",
  },
  primaryButton: {
    backgroundColor: primary,
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 14,
  },
  primaryButtonText: {
    color: "#ffffff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
    
  },
  logoutButton: {
    backgroundColor: "#DC2626",
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 10,
  },
  logoutText: {
    color: "#ffffff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});
