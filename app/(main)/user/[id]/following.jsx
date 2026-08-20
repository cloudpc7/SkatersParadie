import { useEffect } from "react";
import { useLocalSearchParams } from "expo-router";
import { useDispatch, useSelector } from "react-redux";
import { fetchFollowingStub } from "../../../../src/api/stubs";
import { Screen } from "../../../../src/components/primitives";
import {
  followingReceived,
  socialFailed,
  socialRequested,
} from "../../../../src/store/slices/socialSlice";

export default function FollowingScreen() {
  const { id } = useLocalSearchParams();
  const dispatch = useDispatch();
  const social = useSelector((state) => state.social);

  useEffect(() => {
    let cancelled = false;
    dispatch(socialRequested(id));
    fetchFollowingStub(id)
      .then((items) => {
        if (!cancelled) dispatch(followingReceived(items));
      })
      .catch((error) => {
        if (!cancelled) dispatch(socialFailed(error.message));
      });
    return () => {
      cancelled = true;
    };
  }, [dispatch, id]);

  const status =
    social.status === "error"
      ? "error"
      : social.status === "ready" && social.following.length === 0
        ? "empty"
        : "ready";

  return (
    <Screen
      status={status}
      emptyTitle="Not following anyone yet"
      emptyBody="Following list is a social stub."
      errorBody={social.error}
    />
  );
}
