import { View, type ViewProps } from "react-native";

import { useTheme } from "@/hooks/use-theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export type ThemedViewProps = ViewProps;

export function ThemedView({
  style,
  safe = false,
  // children,
  ...otherProps
}: ThemedViewProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  if (!safe) {
    <View
      style={[{ backgroundColor: theme.background }, style]}
      {...otherProps}
    />;
  }

  return (
    <View
      style={[
        {
          backgroundColor: theme.background,
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        },
        style,
      ]}
      {...otherProps}
    />
  );
}
