// app/create-task.jsx

import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { createTask } from "../src/firebase/taskFunctions";
import { useAuth } from "../src/context/AuthContext";

export default function CreateTask() {
  const router = useRouter();
  const { user } = useAuth();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [assignedEmail, setAssignedEmail] = useState("");
  const [error, setError] = useState("");

  const handleCreate = async () => {
    if (!title.trim()) return setError("יש להזין כותרת למשימה");
    if (!assignedEmail.includes("@"))
      return setError("יש להזין אימייל תקין");

    try {
      await createTask({
        title,
        description,
        priority,
        assignedToEmail: assignedEmail,
      });

      router.replace("/tasks");
    } catch (e) {
      console.log("CreateTask Error:", e);
      setError("שגיאה ביצירת המשימה");
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Text style={styles.title}>יצירת משימה חדשה</Text>

      <Text style={styles.label}>כותרת</Text>
      <TextInput
        style={styles.input}
        placeholder="לדוגמה: פתיחת תיק"
        placeholderTextColor="#aaa"
        textAlign="right"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>תיאור</Text>
      <TextInput
        style={[styles.input, { height: 80 }]}
        placeholder="פרטים נוספים"
        placeholderTextColor="#aaa"
        multiline
        textAlign="right"
        value={description}
        onChangeText={setDescription}
      />

      <Text style={styles.label}>אימייל של מי שמקבל משימה</Text>
      <TextInput
        style={styles.input}
        placeholder="example@gmail.com"
        placeholderTextColor="#aaa"
        textAlign="right"
        autoCapitalize="none"
        value={assignedEmail}
        onChangeText={setAssignedEmail}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={handleCreate}>
        <Text style={styles.buttonText}>צור משימה</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.replace("/tasks")}>
        <Text style={styles.back}>↩ חזרה למשימות</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const bg = "#050816";
const cardBg = "#111827";
const primary = "#4C6FFF";

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: bg, padding: 20 },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "right",
    marginBottom: 12,
  },
  label: { color: "#ccc", marginTop: 10, textAlign: "right" },
  input: {
    backgroundColor: cardBg,
    borderRadius: 10,
    padding: 12,
    marginTop: 5,
    color: "#fff",
    borderWidth: 1,
    borderColor: "#333",
  },
  button: {
    backgroundColor: primary,
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
  },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  back: { color: "#60A5FA", textAlign: "center", marginTop: 20 },
  error: { color: "red", textAlign: "right", marginTop: 10 },
});
