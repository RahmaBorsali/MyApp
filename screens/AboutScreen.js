import React from "react";
import { View, Text, Button } from "react-native";

export default function AboutScreen({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 12 }}>
      <Text style={{ fontSize: 24, fontWeight: "700" }}>About</Text>

      <Button title="Back to Home" onPress={() => navigation.navigate("Home")} />
    </View>
  );
}
