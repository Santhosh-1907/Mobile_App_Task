import { router } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import { Alert, Text, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import Constants from "expo-constants";

import AppButton from "../../src/components/AppButton";
import AppInput from "../../src/components/AppInput";
import Card from "../../src/components/Card";
import { authActions, useAuthStore } from "../../src/store/auth";

const PROFILE_KEY = "TASKAPP_PROFILE";

type ProfileData = {
  fullName: string;
  email: string;
  role: string;
};

export default function Profile() {
  const mobile = useAuthStore((s) => s.mobile);

  const appVersion =
  Constants.expoConfig?.version ||
  (Constants as any)?.manifest2?.extra?.expoClient?.version ||
  (Constants as any)?.manifest?.version ||
  "1.0.0";

  const [edit, setEdit] = useState(false);
  const [notifStatus, setNotifStatus] = useState<"Granted" | "Denied" | "Unknown">("Unknown");

  const [profile, setProfile] = useState<ProfileData>({
    fullName: "Demo User",
    email: "demo.user@mail.com",
    role: "User",
  });

  const initials = useMemo(() => {
    const parts = profile.fullName.trim().split(" ").filter(Boolean);
    const a = parts[0]?.[0] ?? "U";
    const b = parts[1]?.[0] ?? "";
    return (a + b).toUpperCase();
  }, [profile.fullName]);

  const loadProfile = async () => {
    try {
      const raw = await AsyncStorage.getItem(PROFILE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      setProfile((p) => ({ ...p, ...parsed }));
    } catch {}
  };

  const saveProfile = async () => {
    if (!profile.fullName.trim()) {
      Alert.alert("Validation", "Full Name is required.");
      return;
    }
    if (profile.email && !/^\S+@\S+\.\S+$/.test(profile.email)) {
      Alert.alert("Validation", "Enter a valid email.");
      return;
    }
    await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    setEdit(false);
    Alert.alert("Saved", "Profile updated locally.");
  };

  const refreshNotificationStatus = async () => {
    try {
      const p = await Notifications.getPermissionsAsync();
      if (p.status === "granted") setNotifStatus("Granted");
      else if (p.status === "denied") setNotifStatus("Denied");
      else setNotifStatus("Unknown");
    } catch {
      setNotifStatus("Unknown");
    }
  };

  useEffect(() => {
    loadProfile();
    refreshNotificationStatus();
  }, []);

  const logout = async () => {
    await authActions().logout();
    router.replace("/(auth)/login");
  };

  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: "#F8FAFC" }}>
      {/* Header */}
      <View style={{ flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 14 }}>
        <View
          style={{
            width: 54,
            height: 54,
            borderRadius: 18,
            backgroundColor: "rgba(15,23,42,0.08)",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text style={{ fontWeight: "900", fontSize: 18, color: "#0F172A" }}>{initials}</Text>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 18, fontWeight: "900", color: "#0F172A" }}>
            {profile.fullName}
          </Text>
          <Text style={{ color: "#64748B", marginTop: 2 }}>
            {profile.role} • v{appVersion}
          </Text>
        </View>

        <AppButton
          title={edit ? "Cancel" : "Edit"}
          onPress={() => setEdit((v) => !v)}
          variant="default"
        />
      </View>

      {/* Details card */}
      <Card>
        <Text style={{ fontSize: 16, fontWeight: "900", marginBottom: 10 }}>Profile Details</Text>

        <AppInput
          label="Full Name"
          value={profile.fullName}
          onChangeText={(t) => setProfile((p) => ({ ...p, fullName: t }))}
          placeholder="Your name"
          disabled={!edit}
        />

        <AppInput
          label="Email"
          value={profile.email}
          onChangeText={(t) => setProfile((p) => ({ ...p, email: t }))}
          placeholder="you@mail.com"
          disabled={!edit}
        />

        <AppInput
          label="Mobile"
          value={mobile ?? "-"}
          onChangeText={() => {}}
          disabled={true}
          hint="Mobile comes from login (read-only)"
        />

        <AppInput
          label="Role"
          value={profile.role}
          onChangeText={(t) => setProfile((p) => ({ ...p, role: t }))}
          placeholder="User / Admin"
          disabled={!edit}
        />

        <View style={{ height: 10 }} />

        {/* Notification status */}
        <View
          style={{
            paddingVertical: 10,
            paddingHorizontal: 12,
            borderRadius: 14,
            backgroundColor: "rgba(59,130,246,0.10)",
            borderWidth: 1,
            borderColor: "rgba(59,130,246,0.18)",
          }}
        >
          <Text style={{ fontWeight: "900", color: "#1D4ED8" }}>
            Notifications: {notifStatus}
          </Text>
          <Text style={{ color: "#475569", marginTop: 4, fontSize: 12 }}>
            (Refresh from Settings if you change permission)
          </Text>
        </View>

        {edit ? (
          <>
            <View style={{ height: 12 }} />
            <AppButton title="Save Changes" onPress={saveProfile} variant="primary" />
          </>
        ) : null}

        <View style={{ height: 14 }} />
        <AppButton title="Logout" onPress={logout} variant="danger" />
      </Card>
    </View>
  );
}
