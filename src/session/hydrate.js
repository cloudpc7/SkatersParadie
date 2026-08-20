import {
  readProfileSnapshot,
  readSession,
} from "../storage/secure";
import { signedIn } from "../store/slices/authSlice";
import { hydrateProfileSnapshot } from "../store/slices/profileSlice";

let didHydrate = false;

export function hydrateSessionOnce(store) {
  if (didHydrate) return;
  didHydrate = true;

  const session = readSession();
  if (!session?.tokens || !session?.user) {
    return;
  }

  store.dispatch(signedIn(session.user));

  const snapshot = readProfileSnapshot();
  if (snapshot) {
    store.dispatch(hydrateProfileSnapshot(snapshot));
  }
}
