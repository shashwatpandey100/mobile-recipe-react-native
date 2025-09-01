import { View, Text, Alert, ScrollView, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform } from "react-native";
import React from "react";
import { Link, useRouter } from "expo-router";
import { useSignIn } from "@clerk/clerk-expo";
import { Eye, EyeClosed } from "lucide-react-native";
import { Image } from "expo-image";

export default function SignIn() {
  const router = useRouter();
  const { signIn, setActive, isLoaded } = useSignIn();

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const handleSignIn = async () => {
    if (!email) return Alert.alert("Please fill your email!");
    if (!password) return Alert.alert("Please fill your password!");
    if (!isLoaded) return;

    setLoading(true);
    try {
      const signInAttempt = await signIn.create({ identifier: email, password });
      if (signInAttempt.status === "complete") {
        await setActive({ session: signInAttempt.createdSessionId });
      } else {
        Alert.alert("Sign in failed, please try again!");
        console.error(signInAttempt);
      }
    } catch (error) {
      Alert.alert("Error", (error as any)?.errors?.[0]?.message || "Sign in failed!");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView className="flex-1 bg-background" behavior={Platform.OS === "ios" ? "height" : "height"}>
      <ScrollView className="flex-1 px-6 pt-12" showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}>
        {/* Logo */}
        <Image source={{ uri: "https://cdn.prod.website-files.com/689fd5ddfb45cacd5b2c576f/68a013d0c886c14f394e23c4_blockitlogo_multicolor-p-500.png" }} style={{ height: 30, marginBottom: 24 }} contentFit="contain" />

        <Text className="mb-8 text-center text-black/70 text-[20px] font-[600]">
          Welcome back! Please sign in to your account.
        </Text>

        {/* Card / Input Container */}
        <View className="flex gap-0.5 mb-6">
          <View className="bg-white p-1 rounded-t-3xl rounded-b-md overflow-hidden">
            <TextInput placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" returnKeyType="next" className="bg-transparent text-xl rounded-xl p-6" />
          </View>

          <View className="bg-white p-1 rounded-b-3xl rounded-t-md overflow-hidden relative">
            <TextInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry={!showPassword} returnKeyType="done" className="bg-transparent text-xl rounded-xl p-6" />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} className="absolute p-3 mt-1 bg-gray-100 rounded-full right-4 top-1/2 -translate-y-1/2">
              {showPassword ? <EyeClosed /> : <Eye />}
            </TouchableOpacity>
          </View>

          <TouchableOpacity disabled={loading} onPress={handleSignIn} className="mt-2 bg-orange rounded-full py-6 items-center justify-center shadow-md">
            <Text className="text-white text-xl font-bold">{loading ? "Signing In..." : "Sign In"}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      {/* Sign Up Link */}
      <View className="mb-16 flex-row justify-center">
        <Text className="text-textLight mr-2 text-lg">Don't have an account?</Text>
        <Link href="/(auth)/sign-up" className="text-primary font-bold text-lg">
          Sign up
        </Link>
      </View>
    </KeyboardAvoidingView>
  );
}
