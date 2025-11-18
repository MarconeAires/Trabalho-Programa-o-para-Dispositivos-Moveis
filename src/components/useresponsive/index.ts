import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Dimensions } from "react-native";

export function useResponsive() {
  const insets = useSafeAreaInsets();
  const { width, height } = Dimensions.get("screen");
  const logoSize = Math.min(width, height) * 0.25;

  return {
    width,
    height,
    insets,
    isSmall: height < 700,
    isLarge: height > 850,
    logoSize: Math.min(width, height) * 0.25
  };
}
