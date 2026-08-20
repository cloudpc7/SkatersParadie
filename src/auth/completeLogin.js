import { writeSession } from "../storage/secure";
import { signedIn } from "../store/slices/authSlice";

export function persistLoginAndPaint(store, { tokens, user }) {
  writeSession({ tokens, user });
  store.dispatch(signedIn(user));
}
