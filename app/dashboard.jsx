import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useAuth } from "../src/context/AuthContext";
import { logoutUser } from "../src/firebase/authFunctions";
import { useRouter } from "expo-router";
import { colors } from "../src/styles/theme";

export default function Dashboard() {
  const { user, role, loading } = useAuth();
  const router = useRouter();

  if (loading) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={{ color: colors.text, fontSize: 20, textAlign: "center" }}>
          טוען נתוני משתמש...
        </Text>
      </SafeAreaView>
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
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>

        {/* כותרת עליונה */}
        <Text style={styles.headerTitle}>לוח הבקרה – LawFlow</Text>

        {/* פרטי משתמש */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>פרטי משתמש</Text>

          <Text style={styles.label}>אימייל:</Text>
          <Text style={styles.value}>{user?.email}</Text>

          <Text style={styles.label}>תפקיד במערכת:</Text>
          <Text style={styles.value}>{roleLabelMap[role] || "לא הוגדר"}</Text>
        </View>

        {/* פעולות מהירות לפי תפקיד */}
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
              <Text style={styles.actionText}>
                ▪ צפייה בתיקים פתוחים והקצאת משימות למתמחים
              </Text>
              <Text style={styles.actionText}>
                ▪ עדכון סטטוס תיקים ויצירת משימות חדשות
              </Text>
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

          {/* מעבר למשימות */}
          <TouchableOpacity
            style={[styles.primaryButton, { marginTop: 20 }]}
            onPress={() => router.push("/tasks")}
          >
            <Text style={styles.primaryButtonText}>מעבר למשימות</Text>
          </TouchableOpacity>
        </View>

        {/* התנתקות */}
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>התנתק</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 60, // 👈 מוריד את כל המסך מטה שלא יעלה על המצלמה
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "600",
    color: colors.primary,
    textAlign: "center",
    marginBottom: 16,
    paddingHorizontal: 10,
    flexWrap: "wrap",
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 15,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: 15,
    textAlign: "right",
  },
  label: {
    color: colors.textLight,
    marginTop: 8,
    textAlign: "right",
  },
  value: {
    color: colors.text,
    fontSize: 16,
    textAlign: "right",
  },
  actionText: {
    color: colors.text,
    fontSize: 15,
    marginTop: 8,
    textAlign: "right",
  },
  primaryButton: {
    backgroundColor: colors.primary,
    padding: 14,
    borderRadius: 12,
    marginTop: 10,
  },
  primaryButtonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },
  logoutButton: {
    marginTop: 10,
    alignSelf: "center",
  },
  logoutText: {
    color: colors.danger,
    fontSize: 16,
    fontWeight: "bold",
  },
});
