// app/signup.jsx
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
import { registerUser } from "../src/firebase/authFunctions";
import { useRouter } from "expo-router";

export default function Signup() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = async () => {
    try {
      setError("");
      await registerUser(email, password);
      router.replace("/dashboard");
    } catch (e) {
      console.log("Signup Error:", e);
      setError("שגיאה בהרשמה, בדוק את הפרטים ונסה שוב");
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.header}>
        <Text style={styles.appName}>LawFlow</Text>
        <Text style={styles.subtitle}>פתיחת משתמש חדש במערכת</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>הרשמה</Text>

        <Text style={styles.label}>אימייל</Text>
        <TextInput
          placeholder="example@lawoffice.com"
          placeholderTextColor="#888"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          textAlign="right"
        />

        <Text style={styles.label}>סיסמה</Text>
        <TextInput
          placeholder="בחר סיסמה חזקה"
          placeholderTextColor="#888"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          textAlign="right"
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <TouchableOpacity style={styles.button} onPress={handleSignup}>
          <Text style={styles.buttonText}>צור משתמש</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/login")}>
          <Text style={styles.link}>כבר יש לך משתמש? התחברות</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const primary = "#22C55E";
const bg = "#050816";
const cardBg = "#111827";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: bg,
    paddingHorizontal: 20,
    justifyContent: "center",
  },
  header: {
    marginBottom: 30,
    alignItems: "flex-end",
  },
  appName: {
    color: "#ffffff",
    fontSize: 34,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#9CA3AF",
    fontSize: 16,
    marginTop: 4,
  },
  card: {
    backgroundColor: cardBg,
    borderRadius: 20,
    padding: 24,
    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 16,
    elevation: 8,
  },
  title: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "right",
  },
  label: {
    color: "#E5E7EB",
    fontSize: 14,
    marginTop: 8,
    marginBottom: 4,
    textAlign: "right",
  },
  input: {
    backgroundColor: "#1F2933",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    color: "#fff",
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#374151",
  },
  button: {
    backgroundColor: primary,
    borderRadius: 12,
    paddingVertical: 12,
    marginTop: 16,
  },
  buttonText: {
    color: "#ffffff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
  link: {
    color: "#60A5FA",
    textAlign: "center",
    marginTop: 16,
    fontSize: 14,
  },
  error: {
    color: "#F87171",
    textAlign: "right",
    marginTop: 4,
    fontSize: 13,
  },
});
