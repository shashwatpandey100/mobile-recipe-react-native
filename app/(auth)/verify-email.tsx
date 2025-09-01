import { View, Text, Alert, ScrollView, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform } from "react-native";
import React from "react";
import { useSignUp } from "@clerk/clerk-expo";
import { Image } from "expo-image";

interface VerifyEmailProps {
  email: string;
  onBack: () => void;
}

export default function VerifyEmail({ email, onBack }: VerifyEmailProps) {
  const { isLoaded, signUp, setActive } = useSignUp();
  const [code, setCode] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  
  const handleVerification = async () => {
    if (!code) return Alert.alert("Please enter the verification code sent to your email.");
    if (!isLoaded) return;
    try {
      setLoading(true);
      const verifyAttempt = await signUp.attemptEmailAddressVerification({ code });
      if (verifyAttempt.status === "complete") await setActive({ session: verifyAttempt.createdSessionId });
      else {
        Alert.alert("Verification failed, please try again!");
        console.log(verifyAttempt);
      }
    } catch (error) {
      Alert.alert("Error", (error as any)?.errors?.[0]?.message || "Verification failed!");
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

        <Text className="mb-8 text-center text-black/70 text-[20px] font-[600]">Welcome to Blockit! Please verify your account.</Text>

        {/* Card / Input Container */}
        <View className="flex gap-0.5 mb-6">
          <View className="bg-white p-1 rounded-3xl overflow-hidden">
            <TextInput placeholder="Code" value={code} onChangeText={setCode} autoCapitalize="none" keyboardType="number-pad" returnKeyType="next" className="bg-transparent text-xl rounded-xl p-6" />
          </View>

          <TouchableOpacity disabled={loading} onPress={handleVerification} className="mt-8 bg-orange rounded-full py-6 items-center justify-center shadow-md">
            <Text className="text-white text-xl font-bold">{loading ? "Verifying..." : "Verify"}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
