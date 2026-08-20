import { clearAllSecureData } from "../storage/secure";
import { signedOut } from "../store/slices/authSlice";
import { feedReset } from "../store/slices/feedSlice";
import { profileReset } from "../store/slices/profileSlice";
import { socialReset } from "../store/slices/socialSlice";

export function signOutEverywhere(store) {
  clearAllSecureData();
  store.dispatch(signedOut());
  store.dispatch(profileReset());
  store.dispatch(feedReset());
  store.dispatch(socialReset());
}
