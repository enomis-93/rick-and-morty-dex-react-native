import { configureStore } from '@reduxjs/toolkit';
import rootSaga from './sagas/rootSaga';
import charactersReducer from './slices/charactersSlice';
import languageReducer from './slices/languageSlice';
import themeReducer from './slices/themeSlice';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const createSagaMiddleware = require('redux-saga').default

const sagaMiddleware = createSagaMiddleware();

console.log('Redux Saga middleware created successfully');
console.log('createSagaMiddleware type:', typeof createSagaMiddleware);

export const store = configureStore({
  reducer: {
    characters: charactersReducer,
    theme: themeReducer,
    language: languageReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: false,
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }).concat(sagaMiddleware),
});

try {
  sagaMiddleware.run(rootSaga);
  console.log('Root saga started successfully');
} catch (error) {
  console.error('Error starting root saga:', error);
}

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;