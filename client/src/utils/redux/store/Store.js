import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

import { themeReducer } from "../slice/themeSlice";
import { useReducer } from "react";
import { userReducer } from "../slice/userReducer";

const rootreducers = combineReducers({
  theme: themeReducer,
  user: userReducer,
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
