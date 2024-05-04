import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

import { themeReducer } from "../slice/themeSlice";

const rootreducers = combineReducers({
  theme: themeReducer,
});

const persistConfig = {
  key: "root",
  storage,
  version: 1,
};

const persistedReducer = persistReducer(persistConfig, rootreducers);

const Store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefalutMiddleware) =>
    getDefalutMiddleware({
      serializableCheck: false,
    }),
});

const persistor = persistStore(Store);
export { Store, persistor };
