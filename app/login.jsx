import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { colors } from "../src/styles/theme";
import { useState } from "react";
import { loginUser } from "../src/firebase/authFunctions";
import { useRouter } from "expo-router";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      await loginUser(email, password);
      router.replace("/dashboard");
    } catch {
      alert("אימייל או סיסמה שגויים");
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <Text style={styles.logo}>LawFlow</Text>
      <Text style={styles.subtitle}>ניהול משרד עורכי דין בחוכמה</Text>

      <View style={styles.card}>
        <TextInput
          style={styles.input}
          placeholder="אימייל"
          placeholderTextColor={colors.textFaint}
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          style={styles.input}
          placeholder="סיסמה"
          placeholderTextColor={colors.textFaint}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>התחבר</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/signup")}>
          <Text style={styles.link}>אין לך חשבון? הרשם כאן</Text>
        </TouchableOpacity>
      </View>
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
  logo: {
    fontSize: 40,
    fontWeight: "bold",
    color: colors.primary,
    textAlign: "center",
  },
  subtitle: {
    color: colors.textLight,
    textAlign: "center",
    marginBottom: 40,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 15,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  input: {
    backgroundColor: "#F9FAFB",
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 12,
    color: colors.text,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  buttonText: {
    color: "#FFF",
    textAlign: "center",
    fontWeight: "bold",
  },
  link: {
    color: colors.primaryLight,
    textAlign: "center",
    marginTop: 15,
    fontWeight: "600",
  },
});
