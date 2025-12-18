import { Pressable, Text } from "react-native";

export default function AppButton({
  title,
  onPress,
  disabled,
  variant = "default",
}: {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: "default" | "primary" | "danger";
}) {
  const bg =
    variant === "primary" ? "#0F172A" : variant === "danger" ? "#991B1B" : "#FFFFFF";
  const fg = variant === "default" ? "#0F172A" : "#FFFFFF";
  const border = variant === "default" ? "#E2E8F0" : "transparent";

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={{
        height: 44,
        borderRadius: 14,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: disabled ? "rgba(15,23,42,0.25)" : bg,
        borderWidth: 1,
        borderColor: border,
      }}
    >
      <Text style={{ fontWeight: "900", color: disabled ? "rgba(255,255,255,0.9)" : fg }}>
        {title}
      </Text>
    </Pressable>
  );
}
