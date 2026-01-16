import React from "react";
import { View, Text, Button } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 12 }}>
      <Text style={{ fontSize: 24, fontWeight: "700" }}>Home</Text>

      <Button title="Go to About" onPress={() => navigation.navigate("About")} />
      <Button title="Go to Contact" onPress={() => navigation.navigate("Contact")} />
    </View>
  );
}
