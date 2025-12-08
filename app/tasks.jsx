// app/tasks.jsx

import { useEffect, useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { useAuth } from "../src/context/AuthContext";
import { getTasksForUser } from "../src/firebase/taskFunctions";
import { useRouter } from "expo-router";

export default function Tasks() {
  const { user } = useAuth();
  const router = useRouter();

  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    if (user?.email) loadTasks();
  }, [user]);

  const loadTasks = async () => {
    try {
      const data = await getTasksForUser(user.email);
      setTasks(data);
    } catch (e) {
      console.log("Error loading tasks:", e);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>המשימות שלי</Text>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push("/create-task")}
      >
        <Text style={styles.addButtonText}>+ משימה חדשה</Text>
      </TouchableOpacity>

      {tasks.length === 0 ? (
        <Text style={styles.empty}>אין משימות להצגה</Text>
      ) : (
        tasks.map((task) => (
          <View key={task.id} style={styles.card}>
            <Text style={styles.cardTitle}>{task.title}</Text>
            <Text style={styles.cardDesc}>{task.description}</Text>

            <Text style={styles.chip}>נוצר על ידי: {task.createdByEmail}</Text>
            <Text style={styles.chipPurple}>הוקצה ל: {task.assignedToEmail}</Text>
          </View>
        ))
      )}

      <TouchableOpacity onPress={() => router.replace("/dashboard")}>
        <Text style={styles.back}>↩ חזרה לדשבורד</Text>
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
  title: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "right",
  },
  addButton: {
    backgroundColor: primary,
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
    alignSelf: "flex-start",
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  empty: {
    color: "#777",
    textAlign: "center",
    marginTop: 20,
  },
  card: {
    backgroundColor: cardBg,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  cardTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "right",
  },
  cardDesc: {
    color: "#ccc",
    marginTop: 4,
    textAlign: "right",
  },
  chip: {
    marginTop: 8,
    color: "#4C6FFF",
  },
  chipPurple: {
    marginTop: 4,
    color: "#A855F7",
  },
  back: {
    color: "#60A5FA",
    marginTop: 20,
    textAlign: "center",
  },
});
