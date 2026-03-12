import { StyleSheet, Text, View, ImageBackground } from "react-native";

export default function Page() {
  return (
    <ImageBackground
      source={require("../image/background.jpg")} resizeMode="cover"
      style={[styles.container, { opacity: 0.7 }]}
    >
      <View style={styles.main}>
        <Text style={styles.title}>My Diary</Text>
        <Text style={styles.subtitle}>施亞蝶 111219006</Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  main: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgb(255, 255, 255)",
    borderRadius: 20,
    paddingVertical: 50,   // 上下間距
    paddingHorizontal: 50, // 左右間距

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  /*main: {
    flex: 1,
    justifyContent: "center",
    maxWidth: 960,
    marginHorizontal: "auto",
  },*/
  title: {
    fontSize: 36,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 18,
    color: "#38434D",
  },
});
