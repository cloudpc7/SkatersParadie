import { useNetworkState } from "expo-network";

export function useOnline() {
  const state = useNetworkState();
  if (state.isConnected == null) return true;
  if (state.isInternetReachable == null) return state.isConnected !== false;
  return state.isConnected !== false && state.isInternetReachable !== false;
}
