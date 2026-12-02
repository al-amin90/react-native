import { Stack } from "expo-router";
import { StatusBar, StyleSheet } from "react-native";

const AuthLayout = () => {
  return (
    <>
      <StatusBar barStyle="auto" />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "none",
        }}
      ></Stack>
    </>
  );
};

export default AuthLayout;

const styles = StyleSheet.create({});
