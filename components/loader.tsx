// components/GlobalLoader.tsx
import { RootState } from "@/store/store";
import { Layout, Spinner, Text, ThemeType, useTheme } from "@ui-kitten/components";
import React from "react";
import { StyleSheet, View } from "react-native";
import { useSelector } from "react-redux";

export default function Loader() {
  const { loading } = useSelector((state: RootState) => state.characters);
  const theme = useTheme();

  if (!loading) return null;

  return (
    <Layout style={dynamicStyles(theme).overlay}>
      <View style={dynamicStyles(theme).box}>
        <Spinner size="large" />
        <Text category="h6" style={dynamicStyles(theme).text}>
          Loading...
        </Text>
      </View>
    </Layout>
  );
}

const dynamicStyles = (theme: ThemeType) =>
  StyleSheet.create({
    overlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: "rgba(0,0,0,0.3)", // keep semi-transparent overlay
      justifyContent: "center",
      alignItems: "center",
      zIndex: 9999,
    },
    box: {
      padding: 20,
      borderRadius: 12,
      backgroundColor: theme["background-basic-color-1"], // dynamic bg
      alignItems: "center",
    },
    text: {
      marginTop: 12,
      color: theme["text-basic-color"], // dynamic text color
    },
  });
