import { Redirect } from "expo-router";
import { useAuthStore } from "../src/store/auth";

export default function Index() {
  const isAuthed = useAuthStore((s) => s.isAuthed);
  return <Redirect href={isAuthed ? "/(tabs)/dashboard" : "/(auth)/login"} />;
}
