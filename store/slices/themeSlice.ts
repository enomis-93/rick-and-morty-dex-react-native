import { StorageKeys } from '@/utils/storageKeys';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { setItem } from 'expo-secure-store';

interface ThemeState {
  isDark: boolean;
  loading: boolean;
}

const initialState: ThemeState = {
  isDark: true,
  loading: true,
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.isDark = !state.isDark;
      setItem(StorageKeys.IS_DARK_MODE, state.isDark ? 'true' : 'false');
    },
    setTheme: (state, action: PayloadAction<boolean>) => {
      state.isDark = action.payload;
      setItem(StorageKeys.IS_DARK_MODE, state.isDark ? 'true' : 'false');
    },
  }
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
