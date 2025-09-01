import { View, Text } from "react-native";
import React from "react";

export default function Favourites() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
      className="bg-background"
    >
      <Text className="text-lg font-bold">Favourites page</Text>
    </View>
  );
}
