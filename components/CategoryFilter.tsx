import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { Image } from "expo-image";

export default function CategoryFilter({ categories, selectedCategory, onSelectCategory }: any) {
  return (
    <View className="px-4 py-2">
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerClassName="flex-row gap-3"
      >
        {categories.map((category: any) => {
          const isSelected = selectedCategory === category.name;
          return (
            <TouchableOpacity
              key={category.id}
              className={`flex items-center rounded-2xl px-4 py-2 border ${
                isSelected ? "bg-blue-500 border-blue-600" : "bg-white border-gray-200"
              }`}
              onPress={() => onSelectCategory(category.name)}
              activeOpacity={0.7}
            >
              <Image
                source={{ uri: category.image }}
                className={`w-12 h-12 rounded-full mb-1 ${
                  isSelected ? "border-2 border-white" : ""
                }`}
                contentFit="cover"
                transition={300}
              />
              <Text
                className={`text-sm font-medium ${
                  isSelected ? "text-white" : "text-gray-700"
                }`}
              >
                {category.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}
