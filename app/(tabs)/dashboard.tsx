import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
import Card from "../../src/components/Card";
import { useAuthStore } from "../../src/store/auth";

function MenuCard({ title, sub, onPress }: { title: string; sub: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={{ marginBottom: 12 }}>
      <Card>
        <Text style={{ fontSize: 16, fontWeight: "800" }}>{title}</Text>
        <Text style={{ marginTop: 6, color: "#475569" }}>{sub}</Text>
      </Card>
    </Pressable>
  );
}

export default function Dashboard() {
  const name = useAuthStore((s) => s.userName);

  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: "#F8FAFC" }}>
      <Text style={{ fontSize: 22, fontWeight: "900" }}>Hi, {name} 👋</Text>
      <Text style={{ color: "#475569", marginTop: 6, marginBottom: 14 }}>
        Clean UI, spacing, shadows, and simple navigation.
      </Text>

      <MenuCard title="Posts" sub="Fetch posts from API + caching + offline mode" onPress={() => router.push("/(tabs)/posts")} />
      <MenuCard title="Profile" sub="View your details and logout" onPress={() => router.push("/(tabs)/profile")} />
      <MenuCard title="Settings" sub="App options and notifications" onPress={() => router.push("/(tabs)/settings")} />
    </View>
  );
}
