import React from "react";
import { View, Text } from "react-native";

export default function OfflineBanner({
  text = "You are offline. Showing cached data.",
}: {
  text?: string;
}) {
  return (
    <View
      style={{
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 14,
        backgroundColor: "rgba(245, 158, 11, 0.18)",
        borderWidth: 1,
        borderColor: "rgba(245, 158, 11, 0.35)",
        marginBottom: 12,
      }}
    >
      <Text style={{ fontWeight: "800", color: "#92400E" }}>{text}</Text>
    </View>
  );
}
