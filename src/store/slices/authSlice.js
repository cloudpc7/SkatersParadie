import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  status: "anonymous",
  user: null,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signedIn(state, action) {
      state.status = "signed_in";
      state.user = action.payload;
      state.error = null;
    },
    signedOut() {
      return initialState;
    },
    authFailed(state, action) {
      state.error = action.payload;
    },
    clearAuthError(state) {
      state.error = null;
    },
  },
});

export const { signedIn, signedOut, authFailed, clearAuthError } =
  authSlice.actions;
export default authSlice.reducer;
