// userSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentUser: null,
  loading: false,
  alert: {
    type: "",
    message: "",
  },
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    // login
    loginStart: (state) => {
      state.loading = true;
      state.alert = {};
    },
    loginSuccess: (state, action) => {
      state.loading = false;
      state.currentUser = action.payload;
      state.alert = {
        type: "success",
        message: "Login Success",
      };
    },
    loginFailure: (state) => {
      state.loading = false;
      state.alert = {
        type: "error",
        message: "Invalid email or password",
      };
    },
    resetAlert: (state) => {
      state.alert = {
        type: "",
        message: "",
      };
    },
  },
});

const { loginStart, loginSuccess, loginFailure, resetAlert } =
  userSlice.actions;
const userReducer = userSlice.reducer;

export { loginStart, loginSuccess, loginFailure, resetAlert, userReducer };
