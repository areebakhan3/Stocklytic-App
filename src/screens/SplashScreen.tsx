import React, { useEffect } from "react";
import { View, Text } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/AppNavigator";

type SplashScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Splash"
>;

export default function SplashScreen() {
  const navigation = useNavigation<SplashScreenNavigationProp>();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate("MainTabs"); // ✅ go to tabs
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View className="flex-1 items-center justify-center bg-[#1E3A8A]">
      <Text className="text-white text-5xl font-extrabold tracking-wide">
        Stocklytic
      </Text>
      <Text className="text-green-400 text-base mt-2 italic">
        AI-Powered Business Automation 🚀
      </Text>
    </View>
  );
}
