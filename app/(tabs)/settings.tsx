import { setLanguage } from '@/store/slices/languageSlice';
import { toggleTheme } from '@/store/slices/themeSlice';
import { RootState } from '@/store/store';
import {
  Card,
  Divider,
  IndexPath,
  Layout,
  Select,
  SelectItem,
  Text,
  ThemeType,
  Toggle,
  useTheme,
} from '@ui-kitten/components';
import { Info, Moon, Palette, Sun } from 'lucide-react-native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';


export default function SettingsScreen() {
  const dispatch = useDispatch();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
   const { t } = useTranslation();
  const { isDark } = useSelector((state: RootState) => state.theme);
  const { currentLanguage, languages } = useSelector((state: RootState) => state.language);

  const handleThemeToggle = () => {
    dispatch(toggleTheme());
  };

  const changeLanguage = (index: IndexPath | IndexPath[]) => {
    const i = Array.isArray(index) ? index[0].row : index.row; // single-select
    const langCode = languages[i].code;
    dispatch(setLanguage(langCode));
  };

  return (
    <Layout style={[createDynamicStyle(theme).container, { paddingTop: insets.top }]}>
        <ScrollView contentContainerStyle={createDynamicStyle(theme).scrollContainer}>
          <View style={createDynamicStyle(theme).header}>
            <Text category="h4" style={createDynamicStyle(theme).title}>
              {t('settings_page.title')}
            </Text>
          </View>

          <Card style={createDynamicStyle(theme).card} >
            <View style={createDynamicStyle(theme).cardHeader}>
              <Palette color={theme['color-primary-500']} size={24} />
              <Text category="h6" style={createDynamicStyle(theme).cardTitle}>
                {t('settings_page.language_selection')}
              </Text>
            </View>
            <Divider style={createDynamicStyle(theme).divider} />
              <View>
                <Select
                  selectedIndex={new IndexPath(languages.findIndex(l => l.code === currentLanguage))}
                  value={languages.find(l => l.code === currentLanguage)?.label}
                  onSelect={changeLanguage}
                >
                  {languages.map(l => (
                    <SelectItem key={l.code} title={l.label} />
                  ))}
                </Select>
              </View>
          </Card>

          <Card style={createDynamicStyle(theme).card}>
            <View style={createDynamicStyle(theme).cardHeader}>
              <Palette color={theme['color-primary-500']} size={24} />
              <Text category="h6" style={createDynamicStyle(theme).cardTitle}>
                {t('settings_page.appearance')}
              </Text>
            </View>
            <Divider style={createDynamicStyle(theme).divider} />
            <View style={createDynamicStyle(theme).settingItem}>
              <View style={createDynamicStyle(theme).settingInfo}>
                {isDark ? (
                  <Moon color={theme['color-basic-600']} size={20} />
                ) : (
                  <Sun color={theme['color-basic-600']} size={20} />
                )}
                <View style={createDynamicStyle(theme).settingText}>
                  <Text category="s1">{t('settings_page.dark_theme')}</Text>
                  <Text category="c1" appearance="hint">
                    {t('settings_page.dark_theme_description')}
                  </Text>
                </View>
              </View>
              <Toggle
                checked={isDark}
                onChange={handleThemeToggle}
              />
            </View>
          </Card>

          <Card style={createDynamicStyle(theme).card}>
            <View style={createDynamicStyle(theme).cardHeader}>
              <Info color={theme['color-primary-500']} size={24} />
              <Text category="h6" style={createDynamicStyle(theme).cardTitle}>
                About
              </Text>
            </View>
            <Divider style={createDynamicStyle(theme).divider} />
            <View style={createDynamicStyle(theme).aboutContent}>
              <Text category="s1" style={createDynamicStyle(theme).aboutTitle}>
               {t('settings_page.about_title')} Rick and Morty App
              </Text>
              <Text category="p2" appearance="hint" style={createDynamicStyle(theme).aboutDescription}>
                {t('settings_page.about_description')}
              </Text>

              <View style={createDynamicStyle(theme).infoRow}>
                <Text category="s2">Version:</Text>
                <Text category="p2" appearance="hint">1.0.0</Text>
              </View>

              <View style={createDynamicStyle(theme).infoRow}>
                <Text category="s2">API:</Text>
                <Text category="p2" appearance="hint">rickandmortyapi.com</Text>
              </View>

              <View style={createDynamicStyle(theme).infoRow}>
                <Text category="s2">{t('settings_page.built_with')}</Text>
                <Text category="p2" appearance="hint">React Native & Expo & UI Kitten</Text>
              </View>

              <Text category="c1" appearance="hint" style={createDynamicStyle(theme).disclaimer}>
                {t('settings_page.disclaimer')}
              </Text>
            </View>
          </Card>
        </ScrollView>
    </Layout>
  );
}

export const createDynamicStyle = (theme: ThemeType) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme['background-basic-color-1'],
    },
    scrollContainer: {
      padding: 16,
    },
    header: {
      marginBottom: 24,
    },
    title: {
      textAlign: 'center',
      color: theme['text-basic-color'],
    },
    card: {
      marginBottom: 16,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: theme['border-basic-color-1'],
      backgroundColor: theme['background-basic-color-2'],
    },
    cardHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
    },
    cardTitle: {
      marginLeft: 12,
      color: theme['text-basic-color'],
    },
    divider: {
      marginVertical: 16,
      borderColor: theme['border-basic-color-2'],
      borderWidth: 1,
    },
    settingItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    settingInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    settingText: {
      marginLeft: 12,
      flex: 1,
    },
    settingLabel: {
      color: theme['text-basic-color'],
    },
    settingHint: {
      color: theme['text-hint-color'],
    },
    aboutContent: {
      gap: 12,
    },
    aboutTitle: {
      marginBottom: 8,
      color: theme['text-basic-color'],
    },
    aboutDescription: {
      lineHeight: 20,
      marginBottom: 16,
      color: theme['text-hint-color'],
    },
    infoRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    infoText: {
      color: theme['text-basic-color'],
    },
    infoHint: {
      color: theme['text-hint-color'],
    },
    disclaimer: {
      marginTop: 16,
      fontStyle: 'italic',
      lineHeight: 16,
      color: theme['text-hint-color'],
    },
  });