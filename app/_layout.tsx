import SafeScreen from "@/components/SafeScreen";
import "../global.css";
import { ClerkProvider } from "@clerk/clerk-expo";
import { tokenCache } from "@clerk/clerk-expo/token-cache";
import { Slot } from "expo-router";
import { StatusBar } from "react-native";

export default function RootLayout() {
  return (
    <ClerkProvider tokenCache={tokenCache}>
      <SafeScreen>
        <StatusBar barStyle="dark-content" backgroundColor="#e1e0e1" />
        <Slot />
      </SafeScreen>
    </ClerkProvider>
  );
}
