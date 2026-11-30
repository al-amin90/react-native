import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

const Contact = () => {
  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: "purple" }]}>Contact Page</Text>
      <Link style={styles.link} href={"/"}>
        Home Back{" "}
      </Link>
    </View>
  );
};

export default Contact;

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
