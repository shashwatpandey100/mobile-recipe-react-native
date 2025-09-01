import { View, ActivityIndicator, Text } from "react-native";

export default function LoadingSpinner({ message = "Loading...", size = "large" }) {
  return (
    <View className="flex-1 justify-center items-center p-8 bg-background">
      <View className="items-center gap-4">
        <ActivityIndicator size={'large'} />
        <Text className="text-base text-center">
          {message}
        </Text>
      </View>
    </View>
  );
}