import { router, Stack } from "expo-router";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { auth } from "../components/firebase";

export default function RootLayout() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      router.replace(user ? "/(tabs)/chatList" : "/(auth)/signIn");

      setLoading(false);
    });

    return unsubscribe;
  }, []);

  if (loading) return null;

  return (
    <Stack>
      <Stack.Screen name="(auth)/signIn" />
      <Stack.Screen name="(auth)/signUp" />
      <Stack.Screen name="(tabs)/chatList" />
      <Stack.Screen name="(auth)/chat/[chatId]" />
    </Stack>
  );
}
