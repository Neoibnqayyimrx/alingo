import { tokenCache } from "@/lib/tokenCache";
import { useLanguageStore } from "@/store";
import { ClerkProvider, useAuth } from "@clerk/clerk-expo";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Slot, useRouter, useSegments } from "expo-router";
import { useEffect, useState } from "react";
import "../global.css";

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;

function InitialLayout() {
  const { isSignedIn, isLoaded } = useAuth();
  const { selectedLanguage } = useLanguageStore();
  const segments = useSegments();
  const router = useRouter();
  const [hasOnboarded, setHasOnboarded] = useState<boolean | null>(null);
  const [storeHydrated, setStoreHydrated] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem("has_onboarded").then((val) => {
      setHasOnboarded(val === "true");
    });

    if (useLanguageStore.persist.hasHydrated()) {
      setStoreHydrated(true);
      return;
    }

    const unsub = useLanguageStore.persist.onFinishHydration(() => {
      setStoreHydrated(true);
    });

    return () => unsub();
  }, []);

  useEffect(() => {
    if (!isLoaded || hasOnboarded === null || !storeHydrated) return;

    const inAuthGroup = segments[0] === "(auth)";
    const inTabsGroup = segments[0] === "(tabs)";

    if (!hasOnboarded) {
      AsyncStorage.setItem("has_onboarded", "true");
      router.replace("/(auth)/onboarding");
      return;
    }

    if (!isSignedIn) {
      if (!inAuthGroup) router.replace("/(auth)/sign-in");
      return;
    }

    // Signed in
    if (!selectedLanguage) {
      router.replace("/(auth)/language-select");
      return;
    }

    if (!inTabsGroup) {
      router.replace("/(tabs)");
    }
  }, [isSignedIn, isLoaded, hasOnboarded, selectedLanguage, storeHydrated]);

  return <Slot />;
}

export default function RootLayout() {
  return (
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
      <InitialLayout />
    </ClerkProvider>
  );
}
