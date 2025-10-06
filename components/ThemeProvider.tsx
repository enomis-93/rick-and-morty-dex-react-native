import { RootState } from '@/store/store';
import * as eva from '@eva-design/eva';
import { ApplicationProvider } from '@ui-kitten/components';
import React from 'react';
import { useSelector } from 'react-redux';

// Import JSON overrides
import darkOverrides from '@/assets/theme/dark.json';
import lightOverrides from '@/assets/theme/light.json';

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const isDarkTheme = useSelector((state: RootState) => state.theme.isDark);
  // const theme = isDarkTheme ? eva.dark : eva.light;
  const theme = isDarkTheme
    ? { ...eva.dark, ...darkOverrides }
    : { ...eva.light, ...lightOverrides };

  return (
    <ApplicationProvider {...eva} theme={theme}>
      {children}
    </ApplicationProvider>
  );
};