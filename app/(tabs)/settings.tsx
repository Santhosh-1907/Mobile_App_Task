import React, { useEffect, useMemo, useState } from "react";
import { Alert, Pressable, ScrollView, Switch, Text, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Card from "../../src/components/Card";

const SETTINGS_KEY = "TASKAPP_SETTINGS_V1";

const LANGS = [
  { id: "en", label: "English" },
  { id: "ta", label: "தமிழ் (Tamil)" },
];

function Row({ left, right, onPress }) {
  const Wrap = onPress ? Pressable : View;
  return (
    <Wrap
      onPress={onPress}
      style={{
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: "rgba(148,163,184,0.22)",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
      }}
    >
      {left}
      {right}
    </Wrap>
  );
}

function Pill({ text }) {
  return (
    <View
      style={{
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderRadius: 999,
        backgroundColor: "rgba(15,23,42,0.06)",
        borderWidth: 1,
        borderColor: "rgba(15,23,42,0.08)",
      }}
    >
      <Text style={{ fontWeight: "900", color: "#0F172A" }}>{text}</Text>
    </View>
  );
}

function SectionTitle({ title, sub }) {
  return (
    <View style={{ marginBottom: 10 }}>
      <Text style={{ fontSize: 16, fontWeight: "900", color: "#0F172A" }}>
        {title}
      </Text>
      {sub ? (
        <Text style={{ marginTop: 4, color: "#64748B", fontSize: 12 }}>
          {sub}
        </Text>
      ) : null}
    </View>
  );
}

export default function Settings() {
  const [language, setLanguage] = useState("en");
  const [pushEnabled, setPushEnabled] = useState(false);
  const [offlineCache, setOfflineCache] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const langLabel = useMemo(() => {
    return LANGS.find((l) => l.id === language)?.label || "English";
  }, [language]);

  const saveSettings = async (next) => {
    try {
      await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
    } catch {}
  };

  const loadSettings = async () => {
    try {
      const raw = await AsyncStorage.getItem(SETTINGS_KEY);
      if (!raw) return;
      const s = JSON.parse(raw);
      if (s.language) setLanguage(s.language);
      if (typeof s.pushEnabled === "boolean") setPushEnabled(s.pushEnabled);
      if (typeof s.offlineCache === "boolean") setOfflineCache(s.offlineCache);
      if (typeof s.darkMode === "boolean") setDarkMode(s.darkMode);
    } catch {}
  };

  useEffect(() => {
    loadSettings();
  }, []);

  useEffect(() => {
    saveSettings({ language, pushEnabled, offlineCache, darkMode });
  }, [language, pushEnabled, offlineCache, darkMode]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "ta" : "en"));
  };

  const clearCache = async () => {
    // If you want: remove your posts cache keys here.
    // await AsyncStorage.multiRemove(["TASKAPP_POSTS_CACHE","TASKAPP_POSTS_CACHE_AT"]);
    Alert.alert("Cache", "Cache cleared (hook your keys here).");
  };

  return (
    <ScrollView
      contentContainerStyle={{ padding: 16, paddingBottom: 30 }}
      style={{ flex: 1, backgroundColor: "#F8FAFC" }}
    >
      <Text style={{ fontSize: 22, fontWeight: "900", marginBottom: 6 }}>
        Settings
      </Text>
      <Text style={{ color: "#475569", marginBottom: 14 }}>
        Customize language, notifications and app preferences.
      </Text>

      {/* Preferences */}
      <Card>
        <SectionTitle
          title="Preferences"
          sub="Core app settings you’ll actually use."
        />

        <Row
          onPress={toggleLanguage}
          left={
            <View>
              <Text style={{ fontWeight: "900", color: "#0F172A" }}>
                Language
              </Text>
              <Text style={{ color: "#64748B", marginTop: 3, fontSize: 12 }}>
                Tap to switch quickly
              </Text>
            </View>
          }
          right={<Pill text={langLabel} />}
        />

        <Row
          left={
            <View>
              <Text style={{ fontWeight: "900", color: "#0F172A" }}>
                Dark Mode
              </Text>
              <Text style={{ color: "#64748B", marginTop: 3, fontSize: 12 }}>
                UI toggle (wire theme later)
              </Text>
            </View>
          }
          right={
            <Switch value={darkMode} onValueChange={setDarkMode} />
          }
        />

        <Row
          left={
            <View>
              <Text style={{ fontWeight: "900", color: "#0F172A" }}>
                Offline Cache
              </Text>
              <Text style={{ color: "#64748B", marginTop: 3, fontSize: 12 }}>
                Keep cached posts for offline viewing
              </Text>
            </View>
          }
          right={
            <Switch value={offlineCache} onValueChange={setOfflineCache} />
          }
        />
      </Card>

      <View style={{ height: 14 }} />

      {/* Notifications */}
      <Card>
        <SectionTitle
          title="Notifications"
          sub="This is UI-only toggle. Hook permission + token in your Notifications module."
        />

        <Row
          left={
            <View>
              <Text style={{ fontWeight: "900", color: "#0F172A" }}>
                Push Notifications
              </Text>
              <Text style={{ color: "#64748B", marginTop: 3, fontSize: 12 }}>
                Enable/disable alerts
              </Text>
            </View>
          }
          right={
            <Switch value={pushEnabled} onValueChange={setPushEnabled} />
          }
        />
      </Card>

      <View style={{ height: 14 }} />

      {/* Storage */}
      <Card>
        <SectionTitle title="Storage" sub="Maintenance actions." />

        <Pressable
          onPress={clearCache}
          style={{
            height: 44,
            borderRadius: 14,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "rgba(239,68,68,0.12)",
            borderWidth: 1,
            borderColor: "rgba(239,68,68,0.22)",
          }}
        >
          <Text style={{ fontWeight: "900", color: "#991B1B" }}>
            Clear Cache
          </Text>
        </Pressable>

        <Text style={{ marginTop: 10, fontSize: 12, color: "#64748B" }}>
          Tip: You can clear cached API data + reset app preferences here.
        </Text>
      </Card>
    </ScrollView>
  );
}
