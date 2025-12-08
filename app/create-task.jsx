import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
} from "react-native";
import { useAuth } from "../src/context/AuthContext";
import { useRouter } from "expo-router";
import { createTask } from "../src/firebase/taskFunctions";

export default function CreateTask() {
  const { user, role } = useAuth();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [assignedTo, setAssignedTo] = useState("");
  const [error, setError] = useState("");

  const handleCreate = async () => {
    if (!title) {
      setError("יש להזין כותרת למשימה");
      return;
    }

    try {
      setError("");
      await createTask({
        title,
        description,
        priority,
        dueDate: null,
        createdBy: user.uid,
        createdByRole: role,
        assignedTo: assignedTo || user.uid, // אם לא הזין – למשימת עצמי
      });

      router.replace("/tasks");
    } catch (e) {
      console.log("CreateTask Error:", e);
      setError("שגיאה ביצירת המשימה, נסה שוב");
    }
  };

  if (role !== "admin" && role !== "lawyer") {
    return (
      <View style={styles.container}>
        <Text style={styles.noAccess}>רק מנהל תחום או עו״ד יכולים ליצור משימות.</Text>
        <TouchableOpacity onPress={() => router.replace("/dashboard")}>
          <Text style={styles.back}>↩ חזרה לדשבורד</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Text style={styles.title}>יצירת משימה חדשה</Text>

      <Text style={styles.label}>כותרת המשימה</Text>
      <TextInput
        placeholder="לדוגמה: פתיחת תיק ללקוח חדש"
        placeholderTextColor="#888"
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        textAlign="right"
      />

      <Text style={styles.label}>תיאור המשימה</Text>
      <TextInput
        placeholder="פרטים נוספים, מסמכים נדרשים וכו׳"
        placeholderTextColor="#888"
        style={[styles.input, { height: 80 }]}
        value={description}
        onChangeText={setDescription}
        textAlignVertical="top"
        multiline
        textAlign="right"
      />

      <Text style={styles.label}>עדיפות</Text>
      <View style={styles.row}>
        {["low", "medium", "high"].map((p) => (
          <TouchableOpacity
            key={p}
            style={[
              styles.chip,
              priority === p && styles.chipSelected,
            ]}
            onPress={() => setPriority(p)}
          >
            <Text style={styles.chipText}>
              {p === "low" ? "נמוכה" : p === "medium" ? "בינונית" : "גבוהה"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>מי יקבל את המשימה? (UID)</Text>
      <TextInput
        placeholder="אופציונלי – UID של משתמש"
        placeholderTextColor="#888"
        style={styles.input}
        value={assignedTo}
        onChangeText={setAssignedTo}
        textAlign="right"
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={handleCreate}>
        <Text style={styles.buttonText}>שמור משימה</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.replace("/tasks")}>
        <Text style={styles.back}>↩ חזרה לרשימת המשימות</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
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
  title: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "right",
  },
  label: {
    color: "#E5E7EB",
    fontSize: 14,
    marginTop: 10,
    marginBottom: 4,
    textAlign: "right",
  },
  input: {
    backgroundColor: cardBg,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    color: "#fff",
    borderWidth: 1,
    borderColor: "#374151",
  },
  row: {
    flexDirection: "row-reverse",
    marginTop: 6,
  },
  chip: {
    backgroundColor: "#1F2937",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
    marginLeft: 8,
  },
  chipSelected: {
    backgroundColor: primary,
  },
  chipText: {
    color: "#ffffff",
    fontSize: 13,
  },
  button: {
    backgroundColor: primary,
    borderRadius: 12,
    paddingVertical: 12,
    marginTop: 20,
  },
  buttonText: {
    color: "#ffffff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
  error: {
    color: "#F87171",
    textAlign: "right",
    marginTop: 6,
    fontSize: 13,
  },
  back: {
    color: "#60A5FA",
    textAlign: "center",
    marginTop: 16,
    fontSize: 14,
  },
  noAccess: {
    color: "#F87171",
    textAlign: "center",
    marginTop: 50,
    fontSize: 16,
  },
});
