import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { loginUser } from "../src/firebase/authFunctions";
import { useRouter } from "expo-router";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const router = useRouter();

  const handleLogin = async () => {
    try {
      await loginUser(email, password);
      router.replace("/dashboard");
    } catch (e) {
      setError("אימייל או סיסמה לא נכונים");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>LawFlow – כניסה</Text>

        <TextInput
          placeholder="אימייל"
          placeholderTextColor="#aaa"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          placeholder="סיסמה"
          placeholderTextColor="#aaa"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>התחבר</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/signup")}>
          <Text style={styles.link}>אין לך חשבון? הירשם</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", backgroundColor: "#0f0f0f" },
  card: {
    marginHorizontal: 30,
    backgroundColor: "#1a1a1a",
    padding: 30,
    borderRadius: 14,
  },
  title: { color: "white", fontSize: 22, textAlign: "center", marginBottom: 20 },
  input: {
    backgroundColor: "#2b2b2b",
    padding: 12,
    borderRadius: 8,
    color: "white",
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#007bff",
    padding: 14,
    borderRadius: 10,
    marginTop: 10,
  },
  buttonText: { color: "white", textAlign: "center", fontWeight: "bold" },
  link: { color: "#4da6ff", textAlign: "center", marginTop: 10 },
  error: { color: "red", textAlign: "center", marginBottom: 8 },
});
