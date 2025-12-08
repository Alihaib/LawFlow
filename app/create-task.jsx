import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
} from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { createTask } from "../src/firebase/taskFunctions";
import { useAuth } from "../src/context/AuthContext";
import { colors } from "../src/styles/theme";

export default function CreateTask() {
  const router = useRouter();
  const { user } = useAuth();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedEmail, setAssignedEmail] = useState("");
  const [error, setError] = useState("");

  const handleCreate = async () => {
    if (!title.trim()) return setError("נא להזין כותרת למשימה");
    if (!assignedEmail.includes("@")) return setError("נא להזין אימייל תקין");

    try {
      await createTask({
        title,
        description,
        priority: "medium",
        assignedToEmail: assignedEmail,
      });

      router.replace("/tasks");
    } catch (e) {
      console.log("CreateTask Error:", e);
      setError("שגיאה ביצירת המשימה");
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView contentContainerStyle={{ paddingBottom: 60 }}>
          <Text style={styles.header}>יצירת משימה חדשה</Text>

          <View style={styles.card}>
            {/* כותרת */}
            <Text style={styles.label}>כותרת המשימה</Text>
            <TextInput
              style={styles.input}
              placeholder="לדוגמה: פתיחת תיק ללקוח"
              placeholderTextColor={colors.textFaint}
              value={title}
              onChangeText={setTitle}
              textAlign="right"
            />

            {/* תיאור */}
            <Text style={styles.label}>תיאור המשימה</Text>
            <TextInput
              style={[styles.input, { height: 90 }]}
              placeholder="תיאור מפורט של המטלה"
              placeholderTextColor={colors.textFaint}
              value={description}
              onChangeText={setDescription}
              multiline
              textAlign="right"
            />

            {/* למי המשימה */}
            <Text style={styles.label}>האימייל של מקבל המשימה</Text>
            <TextInput
              style={styles.input}
              placeholder="example@gmail.com"
              placeholderTextColor={colors.textFaint}
              value={assignedEmail}
              onChangeText={setAssignedEmail}
              autoCapitalize="none"
              textAlign="right"
            />

            {error ? <Text style={styles.error}>{error}</Text> : null}

            {/* כפתור יצירת משימה */}
            <TouchableOpacity style={styles.button} onPress={handleCreate}>
              <Text style={styles.buttonText}>צור משימה</Text>
            </TouchableOpacity>

            {/* חזרה */}
            <TouchableOpacity
              onPress={() => router.replace("/tasks")}
              style={styles.backButton}
            >
              <Text style={styles.backText}>↩ חזרה למשימות</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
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
    borderRadius: 15,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  label: {
    color: colors.textLight,
    fontSize: 15,
    marginBottom: 5,
    textAlign: "right",
    marginTop: 10,
  },
  input: {
    backgroundColor: "#F9FAFB",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    marginBottom: 12,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },
  buttonText: {
    color: "#FFF",
    fontSize: 16,
    textAlign: "center",
    fontWeight: "bold",
  },
  backButton: {
    marginTop: 15,
  },
  backText: {
    color: colors.primaryLight,
    fontSize: 15,
    textAlign: "center",
  },
  error: {
    color: colors.danger,
    textAlign: "right",
    marginTop: 10,
  },
});
