import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useAuth } from "../src/context/AuthContext";
import { getTasksForUser } from "../src/firebase/taskFunctions";

export default function Tasks() {
  const { user, role, loading } = useAuth();
  const router = useRouter();
  const [tasks, setTasks] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (!loading && user) {
      loadTasks();
    }
  }, [loading, user, role]);

  const loadTasks = async () => {
    try {
      setRefreshing(true);
      const data = await getTasksForUser({ role, uid: user.uid });
      setTasks(data);
    } catch (e) {
      console.log("Error loading tasks:", e);
    } finally {
      setRefreshing(false);
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case "open":
        return "פתוחה";
      case "in_progress":
        return "בטיפול";
      case "done":
        return "סגורה";
      default:
        return status;
    }
  };

  const getPriorityLabel = (priority) => {
    switch (priority) {
      case "high":
        return "גבוהה";
      case "medium":
        return "בינונית";
      case "low":
        return "נמוכה";
      default:
        return priority;
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={{ color: "white" }}>טוען משימות...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>משימות</Text>

        {/* כפתור יצירת משימה – רק למנהל ולעו״ד */}
        {(role === "admin" || role === "lawyer") && (
                <TouchableOpacity
                style={styles.addButton}
                onPress={() => router.push("/create-task")}
                >
                <Text style={styles.addButtonText}>+ משימה חדשה</Text>
                </TouchableOpacity>
        )}
      </View>

      {tasks.length === 0 ? (
        <Text style={styles.emptyText}>לא נמצאו משימות עבור המשתמש.</Text>
      ) : (
        tasks.map((task) => (
          <View key={task.id} style={styles.card}>
            <Text style={styles.taskTitle}>{task.title}</Text>
            {task.description ? (
              <Text style={styles.desc}>{task.description}</Text>
            ) : null}

            <View style={styles.row}>
              <View style={[styles.chip, styles.statusChip]}>
                <Text style={styles.chipText}>
                  סטטוס: {getStatusLabel(task.status)}
                </Text>
              </View>

              <View style={[styles.chip, styles.priorityChip]}>
                <Text style={styles.chipText}>
                  עדיפות: {getPriorityLabel(task.priority)}
                </Text>
              </View>
            </View>
          </View>
        ))
      )}

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.replace("/dashboard")}
      >
        <Text style={styles.backText}>↩ חזרה לדשבורד</Text>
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
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    color: "#ffffff",
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "right",
    flex: 1,
  },
    addButton: {
    backgroundColor: primary,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginTop: 20,
    },

  addButtonText: {
    color: "#ffffff",
    fontWeight: "bold",
  },
  emptyText: {
    color: "#9CA3AF",
    fontSize: 14,
    marginTop: 20,
    textAlign: "center",
  },
  card: {
    backgroundColor: cardBg,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  taskTitle: {
    color: "#F9FAFB",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "right",
  },
  desc: {
    color: "#D1D5DB",
    fontSize: 14,
    marginTop: 4,
    textAlign: "right",
  },
  row: {
    flexDirection: "row-reverse",
    marginTop: 10,
  },
  chip: {
    borderRadius: 999,
    paddingVertical: 4,
    paddingHorizontal: 10,
    marginLeft: 8,
  },
  statusChip: {
    backgroundColor: "#1D4ED8",
  },
  priorityChip: {
    backgroundColor: "#9333EA",
  },
  chipText: {
    color: "#ffffff",
    fontSize: 12,
  },
  backButton: {
    marginTop: 20,
  },
  backText: {
    color: "#60A5FA",
    textAlign: "center",
    fontSize: 16,
  },
});
