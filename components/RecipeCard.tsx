import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";

export default function RecipeCard({ recipe }: { recipe: any }) {
  const router = useRouter();

  return (
    <TouchableOpacity
      className="bg-white rounded-2xl overflow-hidden shadow-md mb-4"
    //   onPress={() => router.push(`/recipe/${recipe.id}`)}
      activeOpacity={0.8}
    >
      {/* Image */}
      <View className="w-full h-40">
        <Image
          source={{ uri: recipe.image }}
          className="w-full h-full"
          contentFit="cover"
          transition={300}
        />
      </View>

      {/* Content */}
      <View className="p-4">
        {/* Title */}
        <Text className="text-base font-semibold text-gray-900" numberOfLines={2}>
          {recipe.title}
        </Text>

        {/* Description (optional) */}
        {recipe.description && (
          <Text className="text-sm text-gray-600 mt-1" numberOfLines={2}>
            {recipe.description}
          </Text>
        )}

        {/* Footer */}
        <View className="flex-row items-center justify-between mt-3">
          {recipe.cookTime && (
            <View className="flex-row items-center">
              <Ionicons name="time-outline" size={14} color="#6b7280" /> 
              <Text className="text-xs text-gray-500 ml-1">{recipe.cookTime}</Text>
            </View>
          )}

          {recipe.servings && (
            <View className="flex-row items-center">
              <Ionicons name="people-outline" size={14} color="#6b7280" />
              <Text className="text-xs text-gray-500 ml-1">{recipe.servings}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}
