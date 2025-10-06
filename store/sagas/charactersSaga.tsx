import { Character, CharactersResponse } from '@/interfaces/characters.interfaces';
import { PayloadAction } from '@reduxjs/toolkit';
import { call, put, takeEvery } from 'redux-saga/effects';
import { fetchCharacterByIdFailure, fetchCharacterByIdRequest, fetchCharacterByIdSuccess, fetchCharactersFailure, fetchCharactersRequest, fetchCharactersSuccess } from '../slices/charactersSlice';
;

const API_BASE_URL = 'https://rickandmortyapi.com/api';

function* fetchCharacters(action: PayloadAction<{ page?: number; name?: string }>) {
  try {
    const { page = 1, name = '' } = action.payload;
    let url = `${API_BASE_URL}/character?page=${page}`;
    
    if (name) {
      url += `&name=${encodeURIComponent(name)}`;
    }

    const response: Response = yield call(fetch, url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: CharactersResponse = yield response.json();
    yield put(fetchCharactersSuccess(data));
  } catch (error) {
    yield put(fetchCharactersFailure(error instanceof Error ? error.message : 'An error occurred'));
  }
}

function* fetchCharacterById(action: PayloadAction<number>) {
  try {
    const id = action.payload;
    const response: Response = yield call(fetch, `${API_BASE_URL}/character/${id}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: Character = yield response.json();
    yield put(fetchCharacterByIdSuccess(data));
  } catch (error) {
    yield put(fetchCharacterByIdFailure(error instanceof Error ? error.message : 'An error occurred'));
  }
}

export default function* charactersSaga() {
  yield takeEvery(fetchCharactersRequest.type, fetchCharacters);
  yield takeEvery(fetchCharacterByIdRequest.type, fetchCharacterById);
}