import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {
  type TypedUseSelectorHook,
  useDispatch,
  useSelector,
} from 'react-redux';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';

import secureLocalStorage from 'react-secure-storage';

// reducers
import authReducer from '@/redux/slices/authSlice';
import applicationReducer from '@/redux/slices/applicationSlice';

const storage = (secureLocalStorage as any).default || secureLocalStorage;

const secureStorageAdapter = {
  getItem: (key: string) => {
    return Promise.resolve(storage.getItem(key));
  },
  setItem: (key: string, value: string) => {
    storage.setItem(key, value);
    return Promise.resolve();
  },
  removeItem: (key: string) => {
    storage.removeItem(key);
    return Promise.resolve();
  },
};

const persistConfig = {
  key: 'root',
  storage: secureStorageAdapter,
  whitelist: ['auth'],
};

const rootReducer = combineReducers({
  auth: authReducer,
  applications: applicationReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

const persistor = persistStore(store);

const useAppDispatch: () => AppDispatch = useDispatch;
const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

type RootState = ReturnType<typeof store.getState>;
type AppDispatch = typeof store.dispatch;

export type { RootState, AppDispatch };
export { store, persistor, useAppDispatch, useAppSelector };
