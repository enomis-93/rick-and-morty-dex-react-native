import { useTheme } from '@ui-kitten/components';
import { Tabs } from "expo-router";
import { Settings, Users } from "lucide-react-native";
import React from "react";
import { useTranslation } from 'react-i18next';

export default function TabLayout() {
  const theme = useTheme();
  const { t } = useTranslation();

  return (  
    <Tabs
      initialRouteName='index'
      screenOptions={{
        tabBarActiveTintColor: theme['color-primary-500'],
        tabBarInactiveTintColor: theme['color-basic-600'],
        tabBarStyle: {
          backgroundColor: theme['background-basic-color-1'],
          borderTopColor: theme['border-basic-color-3'],
        },
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t('tabs_label.characters'),
          tabBarIcon: ({ color, size }) => <Users color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: t('tabs_label.settings'),
          tabBarIcon: ({ color, size }) => <Settings color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}