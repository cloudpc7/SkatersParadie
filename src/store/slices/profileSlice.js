import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  status: "idle",
  me: null,
  error: null,
  source: null,
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    hydrateProfileSnapshot(state, action) {
      state.me = action.payload;
      state.status = "ready";
      state.source = "cache";
      state.error = null;
    },
    profileRequested(state) {
      state.status = "loading";
      state.error = null;
    },
    profileReceived(state, action) {
      state.me = action.payload;
      state.status = "ready";
      state.source = "network";
      state.error = null;
    },
    profileFailed(state, action) {
      state.status = "error";
      state.error = action.payload;
    },
    profileReset() {
      return initialState;
    },
  },
});

export const {
  hydrateProfileSnapshot,
  profileRequested,
  profileReceived,
  profileFailed,
  profileReset,
} = profileSlice.actions;
export default profileSlice.reducer;
