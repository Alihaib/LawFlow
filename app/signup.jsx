import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { registerUser } from "../src/firebase/authFunctions";

export default function Signup() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

        const handleSignup = async () => {
            try {
            await registerUser(email, password);
            router.replace("/dashboard");
            } catch (e) {
            console.log("Signup Error:", e);
            alert("שגיאה בהרשמה");
            }

        };


  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>LawFlow – הרשמה</Text>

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

        <TouchableOpacity style={styles.button} onPress={handleSignup}>
          <Text style={styles.buttonText}>צור חשבון</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/login")}>
          <Text style={styles.link}>יש לך חשבון? התחבר</Text>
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