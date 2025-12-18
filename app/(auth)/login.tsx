import { router } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { Alert, Text, View } from "react-native";
import AppButton from "../../src/components/AppButton";
import AppInput from "../../src/components/AppInput";
import Card from "../../src/components/Card";
import { authActions, persistAuth, useAuthStore } from "../../src/store/auth";

const isValidMobile = (m: string) => /^[6-9]\d{9}$/.test(m);

export default function LoginScreen() {
  const isAuthed = useAuthStore((s) => s.isAuthed);
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  const mobileOk = useMemo(() => isValidMobile(mobile), [mobile]);
  const otpOk = useMemo(() => otp.trim().length === 6, [otp]);

  useEffect(() => {
    // hydrate auth once
    authActions().hydrate();
  }, []);

  useEffect(() => {
    if (isAuthed) router.replace("/(tabs)/dashboard");
  }, [isAuthed]);

  const sendOtp = () => {
    if (!mobileOk) {
      Alert.alert("Invalid mobile", "Enter a valid 10-digit Indian mobile number.");
      return;
    }
    setOtpSent(true);
    Alert.alert("OTP Sent (Mock)", "Use OTP: 123456");
  };

  const login = async () => {
    if (!otpSent) return Alert.alert("Send OTP first");
    if (otp !== "123456") return Alert.alert("Invalid OTP", "Try 123456");
    const a = authActions();
    a.setMobile(mobile);
    a.setAuthed(true);
    await persistAuth();
    router.replace("/(tabs)/dashboard");
  };

  return (
    <View style={{ flex: 1, padding: 18, justifyContent: "center", backgroundColor: "#F8FAFC" }}>
      <Text style={{ fontSize: 28, fontWeight: "800", marginBottom: 8 }}>Login</Text>
      <Text style={{ color: "#475569", marginBottom: 16 }}>
        Enter mobile, send OTP, then login. (Mock flow)
      </Text>

      <Card>
        <AppInput
          label="Mobile Number"
          value={mobile}
          onChangeText={(t) => {
            setMobile(t.replace(/[^\d]/g, "").slice(0, 10));
            setOtp("");
            setOtpSent(false);
          }}
          keyboardType="number-pad"
          placeholder="9876543210"
          error={mobile.length > 0 && !mobileOk ? "Enter a valid mobile number" : undefined}
        />

        <AppInput
          label="OTP"
          value={otp}
          onChangeText={(t) => setOtp(t.replace(/[^\d]/g, "").slice(0, 6))}
          keyboardType="number-pad"
          placeholder="123456"
          disabled={!mobileOk || !otpSent}
          hint={!otpSent ? "OTP disabled until you send OTP" : "Enter 6-digit OTP"}
        />

        <View style={{ height: 12 }} />

        <AppButton title="Send OTP" onPress={sendOtp} disabled={!mobileOk} />
        <View style={{ height: 10 }} />
        <AppButton title="Login" onPress={login} disabled={!otpSent || !otpOk} variant="primary" />
      </Card>
    </View>
  );
}
