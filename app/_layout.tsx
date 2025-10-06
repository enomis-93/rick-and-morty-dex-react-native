import Loader from '@/components/loader';
import { ThemeProvider } from '@/components/ThemeProvider';
import { setTheme } from '@/store/slices/themeSlice';
import { store } from "@/store/store";
import { StorageKeys } from '@/utils/storageKeys';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { getItem } from 'expo-secure-store';
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect, useState } from "react";
import { useTranslation } from 'react-i18next';
import { StyleSheet } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Provider, useDispatch } from "react-redux";
import "../i18n";

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

function RootLayoutNav() {
  const dispatch = useDispatch();
  const { i18n } = useTranslation();
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const init = async () => {
      try {
        const isDarkMode = await getItem(StorageKeys.IS_DARK_MODE);
        if (isDarkMode !== null) {
          dispatch(setTheme(isDarkMode === "true"));
        }

        const storedLang = await getItem(StorageKeys.LANGUAGE);
        if (storedLang) {
          await i18n.changeLanguage(storedLang);
        }
      } catch (e) {
        console.warn("Failed to load settings:", e);
        setError(e as Error);
      } finally {
        setReady(true);
      }
    };

    init();
  }, [dispatch, i18n]);

  // Expo Router uses Error Boundaries to catch errors in the navigation tree.
  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (ready) {
      SplashScreen.hideAsync();
    }
  }, [ready]);

  if (!ready) {
    return null;
  }

  return (
    <ThemeProvider>
      <GestureHandlerRootView style={styles.container}>
        <Stack 
          screenOptions={{ headerBackTitle: "Back" }}
          initialRouteName='(tabs)'
        >
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="character/[id]" options={{ headerShown: false }} />
        </Stack>
        <Loader />
      </GestureHandlerRootView>
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <RootLayoutNav />
      </QueryClientProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});