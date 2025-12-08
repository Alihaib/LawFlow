import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { colors } from "../src/styles/theme";
import { registerUser } from "../src/firebase/authFunctions";
import { useRouter } from "expo-router";
import { useState } from "react";

export default function Signup() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    try {
      await registerUser(email, password);
      router.replace("/dashboard");
    } catch {
      alert("שגיאה בהרשמה");
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <Text style={styles.logo}>LawFlow</Text>
      <Text style={styles.subtitle}>צור חשבון חדש</Text>

      <View style={styles.card}>
        <TextInput
          style={styles.input}
          placeholder="אימייל"
          placeholderTextColor={colors.textFaint}
          autoCapitalize="none"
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

        <TouchableOpacity style={styles.button} onPress={handleSignup}>
          <Text style={styles.buttonText}>צור חשבון</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/login")}>
          <Text style={styles.link}>יש לך חשבון? התחבר</Text>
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

