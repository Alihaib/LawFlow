import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView, Text, View, TouchableOpacity, StyleSheet } from "react-native";
import { useAuth } from "../src/context/AuthContext";
import { getTasksForUser } from "../src/firebase/taskFunctions";
import { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import { colors } from "../src/styles/theme";

export default function Tasks() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const router = useRouter();

  useEffect(() => {
    if (user?.email) loadTasks();
  }, [user]);

  const loadTasks = async () => {
    const data = await getTasksForUser(user.email);
    setTasks(data);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <Text style={styles.header}>המשימות שלי</Text>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push("/create-task")}
        >
          <Text style={styles.addButtonText}>+ משימה חדשה</Text>
        </TouchableOpacity>

        {tasks.length === 0 ? (
          <Text style={styles.empty}>אין משימות להצגה</Text>
        ) : (
          tasks.map((t) => (
            <View key={t.id} style={styles.taskCard}>
              <Text style={styles.taskTitle}>{t.title}</Text>
              <Text style={styles.taskDesc}>{t.description}</Text>

              <Text style={styles.chipBlue}>נוצר על ידי: {t.createdByEmail}</Text>
              <Text style={styles.chipPurple}>הוקצה ל: {t.assignedToEmail}</Text>
            </View>
          ))
        )}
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
    textAlign: "right",
    marginBottom: 18,
  },
  addButton: {
    backgroundColor: colors.primary,
    padding: 12,
    borderRadius: 10,
    alignSelf: "flex-start",
    marginBottom: 20,
  },
  addButtonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  empty: {
    textAlign: "center",
    color: colors.textLight,
    marginTop: 50,
  },
  taskCard: {
    backgroundColor: colors.card,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 18,
    marginBottom: 15,
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.text,
    textAlign: "right",
  },
  taskDesc: {
    color: colors.textLight,
    marginTop: 5,
    textAlign: "right",
  },
  chipBlue: {
    marginTop: 10,
    color: colors.primaryLight,
    textAlign: "right",
  },
  chipPurple: {
    marginTop: 4,
    color: "#A855F7",
    textAlign: "right",
  },
});
