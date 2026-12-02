import Spacer from "@/components/Spacer";
import ThemedLogo from "@/components/ThemedLogo";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Link } from "expo-router";
import { StyleSheet, View } from "react-native";

const Home = () => {
  return (
    <ThemedView style={styles.container}>
      <ThemedLogo style={styles.img} />
      <Spacer height={10} />
      <ThemedText type="title" themeColor="title">
        The Number 1
      </ThemedText>
      <ThemedText type="smallBold" themeColor="text">
        Reading List
      </ThemedText>
      <View style={styles.card}>
        <ThemedText type="smallBold" themeColor="text">
          Hello this is card
        </ThemedText>
      </View>
      <Link style={styles.link} href="/login">
        <ThemedText type="linkPrimary">Login</ThemedText>
      </Link>{" "}
      <Link style={styles.link} href="/register">
        <ThemedText type="linkPrimary">Register</ThemedText>
      </Link>
      <Link style={styles.link} href="/profile">
        <ThemedText type="linkPrimary">Profile</ThemedText>
      </Link>
    </ThemedView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontWeight: "bold",
    fontSize: 18,
  },

  card: {
    backgroundColor: "#eee",
    padding: 20,
    borderRadius: 5,
    borderColor: "#eddd",
  },
  link: {
    marginVertical: 10,
    borderBottomWidth: 1,
  },
});

//  Native Wind
// import * as Device from "expo-device";
// import { Platform, StyleSheet } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";

// import { AnimatedIcon } from "@/components/animated-icon";
// import { HintRow } from "@/components/hint-row";
// import { ThemedText } from "@/components/themed-text";
// import { ThemedView } from "@/components/themed-view";
// import { WebBadge } from "@/components/web-badge";
// import { BottomTabInset, MaxContentWidth, Spacing } from "@/constants/theme";

// function getDevMenuHint() {
//   if (Platform.OS === "web") {
//     return <ThemedText type="small">use browser devtools</ThemedText>;
//   }
//   if (Device.isDevice) {
//     return (
//       <ThemedText type="small">
//         shake device or press <ThemedText type="code">m</ThemedText> in terminal
//       </ThemedText>
//     );
//   }
//   const shortcut = Platform.OS === "android" ? "cmd+m (or ctrl+m)" : "cmd+d";
//   return (
//     <ThemedText type="small">
//       press <ThemedText type="code">{shortcut}</ThemedText>
//     </ThemedText>
//   );
// }

// export default function HomeScreen() {
//   return (
//     <ThemedView style={styles.container}>
//       <SafeAreaView style={styles.safeArea}>
//         <ThemedView style={styles.heroSection}>
//           <AnimatedIcon />
//           <ThemedText type="title" style={styles.title}>
//             Welcome to&nbsp; NSP Appp
//           </ThemedText>
//         </ThemedView>

//         <ThemedText type="code" style={styles.code}>
//           get started
//         </ThemedText>

//         <ThemedView type="backgroundElement" style={styles.stepContainer}>
//           <HintRow
//             title="Try editing"
//             hint={<ThemedText type="code">src/app/index.tsx</ThemedText>}
//           />
//           <HintRow title="Dev tools" hint={getDevMenuHint()} />
//           <HintRow
//             title="Fresh start"
//             hint={<ThemedText type="code">npm run reset-project</ThemedText>}
//           />
//         </ThemedView>

//         {Platform.OS === "web" && <WebBadge />}
//       </SafeAreaView>
//     </ThemedView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     flexDirection: "row",
//   },
//   safeArea: {
//     flex: 1,
//     paddingHorizontal: Spacing.four,
//     alignItems: "center",
//     gap: Spacing.three,
//     paddingBottom: BottomTabInset + Spacing.three,
//     maxWidth: MaxContentWidth,
//   },
//   heroSection: {
//     alignItems: "center",
//     justifyContent: "center",
//     flex: 1,
//     paddingHorizontal: Spacing.four,
//     gap: Spacing.four,
//   },
//   title: {
//     textAlign: "center",
//   },
//   code: {
//     textTransform: "uppercase",
//   },
//   stepContainer: {
//     gap: Spacing.three,
//     alignSelf: "stretch",
//     paddingHorizontal: Spacing.three,
//     paddingVertical: Spacing.four,
//     borderRadius: Spacing.four,
//   },
// });
