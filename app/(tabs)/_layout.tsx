import { useAuth } from "@clerk/clerk-expo";
import { Redirect, Stack, Tabs } from "expo-router";
import { Heart, Search, UtensilsCrossed } from "lucide-react-native";
import { View } from "react-native";

const TabsLayout = () => {
  const { isSignedIn } = useAuth();
  if (!isSignedIn) return <Redirect href={"/(auth)/sign-in"} />;

  return (
    <View className="bg-background flex-1">
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: "#ffffff",
            height: 120, 
            paddingBottom: 10,
            paddingTop: 10,
          },
          tabBarActiveTintColor: "#f2561a",
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Recipies",
            tabBarIcon: ({ color, size }) => <UtensilsCrossed color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="search"
          options={{
            title: "Search",
            tabBarIcon: ({ color, size }) => <Search color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="favourites"
          options={{
            title: "Favourites",
            tabBarIcon: ({ color, size }) => <Heart color={color} size={size} />,
          }}
        />
      </Tabs>
    </View>
  );
};

export default TabsLayout;
