import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  status: "idle",
  followers: [],
  following: [],
  viewerId: null,
  error: null,
};

const socialSlice = createSlice({
  name: "social",
  initialState,
  reducers: {
    socialRequested(state, action) {
      state.status = "loading";
      state.viewerId = action.payload;
      state.error = null;
    },
    followersReceived(state, action) {
      state.status = "ready";
      state.followers = action.payload;
      state.error = null;
    },
    followingReceived(state, action) {
      state.status = "ready";
      state.following = action.payload;
      state.error = null;
    },
    socialFailed(state, action) {
      state.status = "error";
      state.error = action.payload;
    },
    socialReset() {
      return initialState;
    },
  },
});

export const {
  socialRequested,
  followersReceived,
  followingReceived,
  socialFailed,
  socialReset,
} = socialSlice.actions;
export default socialSlice.reducer;
