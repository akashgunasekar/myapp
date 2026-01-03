import { View, Text, StyleSheet } from "react-native";
import React from "react";

const NextPage = () => {
  return (
    // <View style={styles.container}>
    //   <Text style={styles.title}>This is my next page</Text>
    //   <Text style={styles.body}>Hello</Text>
    // </View>

    <View className="flex-1 items-center justify-center bg-white">
  <Text className="text-red-500 text-xl font">
    This is my next page
  </Text>
</View>

  );
};

export default NextPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",

  },
  title: {
    color: "red",
    fontSize: 20,
    fontWeight: "600",
  },
  body:{
    color:"blue",
    fontSize: 34,
    fontWeight: "500",
  }
});
