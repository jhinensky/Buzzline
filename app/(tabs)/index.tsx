import { Pressable, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Buzzline</Text>

      <View style={styles.card}>
        <Text>Card</Text>
        <Text>Name</Text>
        <Text>Number</Text>
        <Text>LastContact</Text>
        <Text>Picture</Text>
        {/* <Image source={} /> */}
      </View>

      <View style={styles.buttonCard}>
        <Pressable style={styles.delB}>
          <Text style={styles.buttonText}>Delete</Text>
        </Pressable>

        <Pressable style={styles.buzzB}>
          <Text style={styles.buttonText}>Buzz</Text>
        </Pressable>

        <Pressable
          onPress={() => console.log("Button pressed")}
          style={styles.functionB}
        >
          <Text style={styles.buttonText}>Push</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "grey",
    padding: 20,
    alignItems: "center",
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    padding: 20,
  },

  card: {
    backgroundColor: "yellow",
    height: 200,
    width: 400,
    marginBottom: 15,
    padding: 10,
  },

  buttonCard: {
    backgroundColor: "yellow",
    height: 200,
    width: 400,
    marginBottom: 15,
    padding: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  buzzB: {
    backgroundColor: "green",
    padding: 15,
    borderRadius: 5,
    flex: 2,
    marginRight: 5,
    marginLeft: 10,
  },

  functionB: {
    backgroundColor: "blue",
    padding: 15,
    borderRadius: 5,
    flex: 1,
    marginHorizontal: 5,
  },

  delB: {
    backgroundColor: "red",
    padding: 15,
    borderRadius: 5,
    flex: 1,
    marginLeft: 5,
  },

  function: {
    flex: 2,
  },

  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },
});
