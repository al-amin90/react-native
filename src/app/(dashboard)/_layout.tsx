import { Colors } from "@/constants/theme";
import { Tabs } from "expo-router";
import { useColorScheme } from "react-native";

const DashboardLayout = () => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme] ?? Colors.light;

  console.log(colorScheme);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.iconColorFocused,
        tabBarInactiveTintColor: theme.iconColor,
        tabBarStyle: {
          backgroundColor: theme.navBackground,
          paddingTop: 10,
          paddingBottom: 10,
          height: 80,
        },
        tabBarLabelStyle: {
          fontSize: 12,
        },
      }}
    >
      <Tabs.Screen name="books" options={{ title: "Books" }} />

      <Tabs.Screen
        name="create"
        options={{
          title: "Create",
          // tabBarIcon: ({ color, size }) => (
          //   <Ionicons name="add-circle-outline" size={size} color={color} />
          // ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          // tabBarIcon: ({ color, size }) => (
          //   <Ionicons name="person-outline" size={size} color={color} />
          // ),
        }}
      />
    </Tabs>
  );
};

export default DashboardLayout;
