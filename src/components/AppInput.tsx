import { Text, TextInput, View } from "react-native";

export default function AppInput({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
  disabled,
  error,
  hint,
}: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  keyboardType?: any;
  disabled?: boolean;
  error?: string;
  hint?: string;
}) {
  return (
    <View style={{ marginBottom: 12 }}>
      <Text style={{ fontSize: 12, fontWeight: "800", color: "#0F172A", marginBottom: 6 }}>
        {label}
      </Text>

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        keyboardType={keyboardType}
        editable={!disabled}
        style={{
          height: 44,
          borderRadius: 14,
          paddingHorizontal: 12,
          borderWidth: 1,
          borderColor: error ? "rgba(239,68,68,0.55)" : "#E2E8F0",
          backgroundColor: disabled ? "rgba(148,163,184,0.18)" : "#FFFFFF",
        }}
      />

      {error ? (
        <Text style={{ marginTop: 6, fontSize: 12, color: "#B91C1C", fontWeight: "700" }}>
          {error}
        </Text>
      ) : hint ? (
        <Text style={{ marginTop: 6, fontSize: 12, color: "#64748B" }}>{hint}</Text>
      ) : null}
    </View>
  );
}
