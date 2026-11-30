import { Link } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";
import Logo from "../assets/img/android-icon-foreground.png";

const Home = () => {
  return (
    <View style={styles.container}>
      <Image source={Logo} />
      <Text style={[styles.title, { color: "purple" }]}>The Number 1</Text>
      <Text style={{ marginTop: 20, fontWeight: 700 }}>Reading List</Text>
      <View style={styles.card}>
        <Text>Hello this is card</Text>
      </View>
      <Link style={styles.link} href="/about">
        About Page
      </Link>{" "}
      <Link style={styles.link} href="/contact">
        Contact Page
      </Link>
    </View>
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
