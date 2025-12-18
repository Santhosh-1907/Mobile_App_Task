import { Text, View } from "react-native";
import AppButton from "./AppButton";

export default function ErrorState({
  title,
  message,
  onRetry,
}: {
  title: string;
  message: string;
  onRetry?: () => void;
}) {
  return (
    <View style={{ padding: 18, borderRadius: 16, backgroundColor: "white", borderWidth: 1, borderColor: "#E2E8F0" }}>
      <Text style={{ fontSize: 16, fontWeight: "900" }}>{title}</Text>
      <Text style={{ marginTop: 8, color: "#475569" }}>{message}</Text>
      {onRetry ? (
        <>
          <View style={{ height: 12 }} />
          <AppButton title="Retry" onPress={onRetry} variant="primary" />
        </>
      ) : null}
    </View>
  );
}
