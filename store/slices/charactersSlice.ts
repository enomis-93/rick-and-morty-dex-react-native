import { Character, CharactersResponse } from '@/interfaces/characters.interfaces';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CharactersState {
  characters: Character[];
  selectedCharacter: Character | null;
  loading: boolean;
  error: string | null;
  haveMoreResults?: boolean;
  currentPage: number;
  totalPages: number;
  searchQuery: string;
}

const initialState: CharactersState = {
  characters: [],
  selectedCharacter: null,
  loading: false,
  haveMoreResults: true,
  error: null,
  currentPage: 1,
  totalPages: 1,
  searchQuery: '',
};

const charactersSlice = createSlice({
  name: 'characters',
  initialState,
  reducers: {
    fetchCharactersRequest: (state, action: PayloadAction<{ page?: number; name?: string }>) => {
      state.loading = true;
      state.error = null;
      state.currentPage = action.payload.page || 1;
      
    },
    fetchCharactersSuccess: (state, action: PayloadAction<CharactersResponse>) => {
      state.loading = false;
      state.totalPages = action.payload.info.pages;
      state.haveMoreResults = state.currentPage < action.payload.info.pages;

      if (state.currentPage > 1) {
        state.characters = [...state.characters, ...action.payload.results];
      } else {
        state.characters = action.payload.results;
      }
    },
    fetchCharactersFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    fetchCharacterByIdRequest: (state, action: PayloadAction<number>) => {
      state.loading = true;
      state.error = null;
    },
    fetchCharacterByIdSuccess: (state, action: PayloadAction<Character>) => {
      state.loading = false;
      state.selectedCharacter = action.payload;
    },
    fetchCharacterByIdFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    clearSelectedCharacter: (state) => {
      state.selectedCharacter = null;
    },
  },
});

export const {
  fetchCharactersRequest,
  fetchCharactersSuccess,
  fetchCharactersFailure,
  fetchCharacterByIdRequest,
  fetchCharacterByIdSuccess,
  fetchCharacterByIdFailure,
  setSearchQuery,
  clearSelectedCharacter,
} = charactersSlice.actions;

export default charactersSlice.reducer;