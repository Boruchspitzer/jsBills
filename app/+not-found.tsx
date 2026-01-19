import { Link, Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
export default function NotFound() {
  return (
    <>
      <Stack.Screen options={{ title: "Not Found" }} />
      <View style={styles.container}>
        <Text style={styles.text}>OOPS... This screen could not be found.</Text>
        <Link href="//(tabs)/index" style={styles.button}>
          Go back to home screen
        </Link>
      </View>
    </>
  );
}
const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "black",
    flex: 1,
  },
  text: {
    color: "white",
    fontSize: 20,
  },
  button: {
    fontSize: 20,
    color: "#fff",
  },
});
