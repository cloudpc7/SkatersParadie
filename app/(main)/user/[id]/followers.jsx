import { useEffect } from "react";
import { useLocalSearchParams } from "expo-router";
import { useDispatch, useSelector } from "react-redux";
import { fetchFollowersStub } from "../../../../src/api/stubs";
import { Screen } from "../../../../src/components/primitives";
import {
  followersReceived,
  socialFailed,
  socialRequested,
} from "../../../../src/store/slices/socialSlice";

export default function FollowersScreen() {
  const { id } = useLocalSearchParams();
  const dispatch = useDispatch();
  const social = useSelector((state) => state.social);

  useEffect(() => {
    let cancelled = false;
    dispatch(socialRequested(id));
    fetchFollowersStub(id)
      .then((items) => {
        if (!cancelled) dispatch(followersReceived(items));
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
      : social.status === "ready" && social.followers.length === 0
        ? "empty"
        : "ready";

  return (
    <Screen
      status={status}
      emptyTitle="No followers yet"
      emptyBody="Follower list is a social stub."
      errorBody={social.error}
    />
  );
}
