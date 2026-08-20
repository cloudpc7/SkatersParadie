import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  status: "idle",
  items: [],
  nextCursor: null,
  error: null,
};

const feedSlice = createSlice({
  name: "feed",
  initialState,
  reducers: {
    feedRequested(state) {
      state.status = "loading";
      state.error = null;
    },
    feedReceived(state, action) {
      state.status = "ready";
      state.items = action.payload.items;
      state.nextCursor = action.payload.nextCursor ?? null;
      state.error = null;
    },
    feedFailed(state, action) {
      state.status = "error";
      state.error = action.payload;
    },
    feedReset() {
      return initialState;
    },
  },
});

export const { feedRequested, feedReceived, feedFailed, feedReset } =
  feedSlice.actions;
export default feedSlice.reducer;
