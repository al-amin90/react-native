import { ThemedView } from "@/components/ThemedView";
import { Link } from "expo-router";
import { StyleSheet, Text } from "react-native";

const About = () => {
  return (
    <ThemedView style={styles.container}>
      <Text style={[styles.title, { color: "purple" }]}>about Page</Text>
      <Link style={styles.link} href={"/"}>
        Home Back{" "}
      </Link>
    </ThemedView>
  );
};

export default About;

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
