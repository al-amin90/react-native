import { TextInput } from "react-native";

import { useTheme } from "expo-router";

export default function ThemedTextInput({ style, ...props }) {
  const theme = useTheme();

  return (
    <TextInput
      style={[
        {
          backgroundColor: theme.uiBackground,
          color: theme.text,
          padding: 20,
          borderRadius: 6,
        },
        style,
      ]}
      {...props}
    />
  );
}
