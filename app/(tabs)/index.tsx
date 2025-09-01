import React from "react";
import LoadingSpinner from "@/components/LoadingSpinner";
import { MealAPI } from "@/services/mealAPI";
import { useRouter } from "expo-router";
import { View, Text, ScrollView, TouchableOpacity, FlatList, RefreshControl } from "react-native";
import { Clock, Users, MapPin, UtensilsCrossed } from "lucide-react-native";
import { useEffect, useState } from "react";
import { Image } from "expo-image";
import CategoryFilter from "@/components/CategoryFilter";
import RecipeCard from "@/components/RecipeCard";

const coffeeTheme = {
  primary: "#8B593E",
  background: "#FFF8F3",
  text: "#4A3428",
  border: "#E5D3B7",
  white: "#FFFFFF",
  textLight: "#9A8478",
  card: "#FFFFFF",
  shadow: "#000000",
};

export default function HomeScreen() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = React.useState(null);
  type Recipe = {
    id: any;
    title: any;
    description: string;
    image: any;
    cookTime: string;
    servings: number;
    category: any;
    area: any;
    ingredients: string[];
    instructions: any;
    originalData: any;
  };

  const [recipes, setRecipes] = React.useState<Recipe[]>([]);
  const [categories, setCategories] = React.useState([]);
  const [featuredRecipe, setFeaturedRecipe] = React.useState<Recipe | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [refreshing, setRefreshing] = React.useState(false);

  const loadData = async () => {
    try {
      setLoading(true);

      const [apiCategories, randomMeals, featuredMeal] = await Promise.all([
        MealAPI.getCategories(),
        MealAPI.getRandomMeals(12),
        MealAPI.getRandomMeal(),
      ]);

      const transformedCategories = apiCategories.map((cat: any, index: any) => ({
        id: index + 1,
        name: cat.strCategory,
        image: cat.strCategoryThumb,
        description: cat.strCategoryDescription,
      }));

      setCategories(transformedCategories);

      if (!selectedCategory) setSelectedCategory(transformedCategories[0].name);

      const transformedMeals = randomMeals
        .map((meal) => MealAPI.transformMealData(meal))
        .filter((meal) => meal !== null);

      setRecipes(transformedMeals);

      const transformedFeatured = MealAPI.transformMealData(featuredMeal);
      setFeaturedRecipe(transformedFeatured);
    } catch (error) {
      console.log("Error loading the data", error);
    } finally {
      setLoading(false);
    }
  };

  const loadCategoryData = async (category:any) => {
    try {
      const meals = await MealAPI.filterByCategory(category);
      const transformedMeals = meals
        .map((meal: any) => MealAPI.transformMealData(meal))
        .filter((meal: any) => meal !== null);
      setRecipes(transformedMeals);
    } catch (error) {
      console.error("Error loading category data:", error);
      setRecipes([]);
    }
  };

  const handleCategorySelect = async (category: any) => {
    setSelectedCategory(category);
    await loadCategoryData(category);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    // await sleep(2000);
    await loadData();
    setRefreshing(false);
  };

  React.useEffect(() => {
    loadData();
  }, []);

  if (loading && !refreshing) return <LoadingSpinner message="Loading delicions recipes..." />;

  return (
    <View className="flex-1" style={{ backgroundColor: coffeeTheme.background }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={coffeeTheme.primary}
          />
        }
        contentContainerStyle={{ paddingBottom: 32 }}
      >
        {/* 🐑🐔🐖 ANIMAL ICONS */}
        <View className="px-5 pt-5 pb-4 flex-row items-center justify-between">
          <Image source={require("../../assets/images/lamb.png")} style={{ width: 100, height: 100 }} />
          <Image source={require("../../assets/images/chicken.png")} style={{ width: 100, height: 100 }} />
          <Image source={require("../../assets/images/pork.png")} style={{ width: 100, height: 100 }} />
        </View>

        {/* ⭐ FEATURED SECTION */}
        {featuredRecipe && (
          <View className="px-5 mb-6">
            <TouchableOpacity
              className="rounded-3xl overflow-hidden"
              style={{
                backgroundColor: coffeeTheme.card,
                shadowColor: coffeeTheme.shadow,
                shadowOffset: { width: 0, height: 12 },
                shadowOpacity: 0.2,
                shadowRadius: 16,
                elevation: 12,
              }}
              activeOpacity={0.9}
              // onPress={() => router.push(`/recipe/${featuredRecipe.id}`)}
            >
              <View className="h-60 relative" style={{ backgroundColor: coffeeTheme.primary }}>
                <Image source={{ uri: featuredRecipe.image }} className="w-full h-full" />
                <View className="absolute inset-0 bg-black/30 justify-between p-5">
                  <View className="bg-[#8B593E] px-3 py-1.5 rounded-full self-start">
                    <Text className="text-white text-xs font-semibold">Featured</Text>
                  </View>

                  <View>
                    <Text className="text-2xl font-extrabold text-white mb-3" numberOfLines={2}>
                      {featuredRecipe.title}
                    </Text>

                    <View className="flex-row gap-4">
                      <View className="flex-row items-center gap-1">
                        <Clock size={16} color={coffeeTheme.white} />
                        <Text className="text-sm text-white font-semibold">{featuredRecipe.cookTime}</Text>
                      </View>
                      <View className="flex-row items-center gap-1">
                        <Users size={16} color={coffeeTheme.white} />
                        <Text className="text-sm text-white font-semibold">{featuredRecipe.servings}</Text>
                      </View>
                      {featuredRecipe.area && (
                        <View className="flex-row items-center gap-1">
                          <MapPin size={16} color={coffeeTheme.white} />
                          <Text className="text-sm text-white font-semibold">{featuredRecipe.area}</Text>
                        </View>
                      )}
                    </View>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        )}

        {/* CATEGORY FILTER */}
        {categories.length > 0 && (
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={handleCategorySelect}
          />
        )}

        {/* 🍲 RECIPES SECTION */}
        <View className="px-4 mt-2">
          <View className="mb-4">
            <Text className="text-[22px] font-extrabold" style={{ color: coffeeTheme.text }}>
              {selectedCategory}
            </Text>
          </View>

          {recipes.length > 0 ? (
            <FlatList
              data={recipes}
              renderItem={({ item }) => (
                <RecipeCard recipe={item} />
              )}
              keyExtractor={(item) => item.id.toString()}
              numColumns={2}
              columnWrapperStyle={{ justifyContent: "space-between", gap: 16 }}
              contentContainerStyle={{ gap: 16 }}
              scrollEnabled={false}
            />
          ) : (
            <View className="items-center py-16 px-8">
              <UtensilsCrossed size={64} color={coffeeTheme.textLight} />
              <Text className="text-lg font-bold mt-4 mb-2" style={{ color: coffeeTheme.text }}>
                No recipes found
              </Text>
              <Text className="text-sm text-center" style={{ color: coffeeTheme.textLight }}>
                Try a different category
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
