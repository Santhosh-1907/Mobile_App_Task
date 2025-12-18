import { ActivityIndicator, Text, View } from "react-native";

export default function LoadingState({ label = "Loading..." }: { label?: string }) {
  return (
    <View style={{ padding: 24, alignItems: "center" }}>
      <ActivityIndicator />
      <Text style={{ marginTop: 10, color: "#475569" }}>{label}</Text>
    </View>
  );
}
