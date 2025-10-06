import i18n from '@/i18n';
import { saveItem } from '@/utils/secureStorage';
import { StorageKeys } from '@/utils/storageKeys';
import { createSlice } from '@reduxjs/toolkit';

interface LanguageState {
  currentLanguage: string;
  languages: { code: string; label: string }[];
  loading: boolean
}

const languages = [
    { code: 'en', label: 'English' },
    { code: 'it', label: 'Italiano' },
];

const initialState: LanguageState = {
  currentLanguage: 'en',
  languages,
  loading: false,
};

const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    loadLanguage: (state, action) => {
      state.currentLanguage = action.payload;
      state.loading = false;
      i18n.changeLanguage(action.payload.toString());
    },
    setLanguage: (state, action) => {
      state.currentLanguage = action.payload;
      i18n.changeLanguage(action.payload.toString());
      saveItem(StorageKeys.LANGUAGE, action.payload.toString());
    }
  }
});

export const { loadLanguage, setLanguage } = languageSlice.actions;
export default languageSlice.reducer;