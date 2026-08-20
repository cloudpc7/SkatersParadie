import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import profileReducer from "./slices/profileSlice";
import feedReducer from "./slices/feedSlice";
import socialReducer from "./slices/socialSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    profile: profileReducer,
    feed: feedReducer,
    social: socialReducer,
  },
});
