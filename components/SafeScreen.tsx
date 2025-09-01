import { View, Text } from "react-native";
import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface SafeScreenProps {
  children: React.ReactNode;
}
const SafeScreen = ({children}: SafeScreenProps) => {
  const insets = useSafeAreaInsets();
  return (
    <View className={`flex-1 pt-[${insets.top}px] bg-transparent`}>
      {children}
    </View>
  );
};

export default SafeScreen;
