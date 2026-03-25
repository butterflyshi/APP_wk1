import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function DiaryItem({ date, content }) {
  return (
    <View style={styles.container}>
      <Text style={styles.date}>{date}</Text>
      <Text style={styles.content}>{content}</Text>
    </View>
  );
}