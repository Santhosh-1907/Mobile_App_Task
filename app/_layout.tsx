import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { initNotifications } from "../src/lib/notifications";

export default function RootLayout() {
  useEffect(() => {
    // Safe to call: asks permission only when needed
    initNotifications();
  }, []);

  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}
