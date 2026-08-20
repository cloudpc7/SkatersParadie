import {
  AlertCircle,
  ArrowLeft,
  ChevronRight,
  Inbox,
  Newspaper,
  User,
  Users,
  WifiOff,
} from "lucide-react-native";
import { cssInterop } from "nativewind";

const ICONS = {
  alert: AlertCircle,
  back: ArrowLeft,
  chevron: ChevronRight,
  empty: Inbox,
  feed: Newspaper,
  profile: User,
  social: Users,
  offline: WifiOff,
};

const SIZES = {
  sm: 16,
  md: 24,
  lg: 32,
};

const TONES = {
  default: "text-gray-800",
  primary: "text-primary-600",
  muted: "text-gray-500",
  inverse: "text-gray-100",
};

Object.values(ICONS).forEach((Cmp) => {
  cssInterop(Cmp, {
    className: {
      target: "style",
      nativeStyleToProp: { color: true },
    },
  });
});

export function Icon({ name, size = "md", tone = "default" }) {
  const Cmp = ICONS[name];
  if (!Cmp) return null;

  return (
    <Cmp
      size={SIZES[size] ?? SIZES.md}
      className={TONES[tone] ?? TONES.default}
    />
  );
}
