import AsyncStorage from "@react-native-async-storage/async-storage";
import { STORAGE_KEYS } from "../constants/storage";

type AuthState = {
  isAuthed: boolean;
  mobile: string | null;
  userName: string;
  setAuthed: (v: boolean) => void;
  setMobile: (m: string | null) => void;
  hydrate: () => Promise<void>;
  logout: () => Promise<void>;
};

let state: AuthState = {
  isAuthed: false,
  mobile: null,
  userName: "Santhosh",
  setAuthed: () => {},
  setMobile: () => {},
  hydrate: async () => {},
  logout: async () => {},
};

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function useAuthStore<T>(selector: (s: AuthState) => T): T {
  const React = require("react");
  const [snap, setSnap] = React.useState(() => selector(state));

  React.useEffect(() => {
    const onChange = () => setSnap(selector(state));
    listeners.add(onChange);
    return () => listeners.delete(onChange);
  }, [selector]);

  return snap;
}

state.setAuthed = (v) => {
  state.isAuthed = v;
  emit();
};

state.setMobile = (m) => {
  state.mobile = m;
  emit();
};

state.hydrate = async () => {
  const raw = await AsyncStorage.getItem(STORAGE_KEYS.AUTH);
  if (!raw) return;
  try {
    const parsed = JSON.parse(raw);
    state.isAuthed = !!parsed.isAuthed;
    state.mobile = parsed.mobile ?? null;
    state.userName = parsed.userName ?? "Santhosh";
    emit();
  } catch {}
};

state.logout = async () => {
  state.isAuthed = false;
  state.mobile = null;
  await AsyncStorage.removeItem(STORAGE_KEYS.AUTH);
  emit();
};

export async function persistAuth() {
  await AsyncStorage.setItem(
    STORAGE_KEYS.AUTH,
    JSON.stringify({
      isAuthed: state.isAuthed,
      mobile: state.mobile,
      userName: state.userName,
    })
  );
}

export function authActions() {
  return state;
}
