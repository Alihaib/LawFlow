import { Stack, useRouter } from "expo-router";
import { AuthProvider, useAuth } from "../src/context/AuthContext";
import { ReactNode, useEffect } from "react";

type AuthGateProps = {
  children: ReactNode;
};

function AuthGate({ children }: AuthGateProps) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.replace("/login" as const);       
    } else {
      router.replace("/dashboard" as const);    
    }
  }, [user, loading]);

  return <>{children}</>;
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <AuthGate>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="login" />
          <Stack.Screen name="signup" />
          <Stack.Screen name="dashboard" />
        </Stack>
      </AuthGate>
    </AuthProvider>
  );
}
