import React from "react";
import { View, Text } from "react-native";
import CustomText from "../components/CustomText";

export default function HomeScreen() {
  return (
    <View className="flex-1 bg-gray-50 px-6 py-8">
      {/* Header */}
      <Text className="text-3xl font-extrabold text-[#1E3A8A] mb-2">
        Welcome to Stocklytic
      </Text>
      <CustomText text="Smart insights for your business 📊" />

      {/* Dashboard Cards */}
      <View className="mt-6">
        <View className="bg-white rounded-2xl p-5 shadow-md mb-4">
          <Text className="text-lg font-bold text-[#1E3A8A]">
            🔹 Profit & Loss Prediction
          </Text>
          <Text className="text-gray-600 mt-1">
            Get financial insights powered by AI.
          </Text>
        </View>

        <View className="bg-white rounded-2xl p-5 shadow-md mb-4">
          <Text className="text-lg font-bold text-[#1E3A8A]">
            🔹 Demand Forecasting
          </Text>
          <Text className="text-gray-600 mt-1">
            Identify top-selling products & predict demand.
          </Text>
        </View>

        <View className="bg-white rounded-2xl p-5 shadow-md mb-4">
          <Text className="text-lg font-bold text-[#1E3A8A]">
            🔹 Business Reports
          </Text>
          <Text className="text-gray-600 mt-1">
            Generate automated monthly & yearly reports.
          </Text>
        </View>

        <View className="bg-white rounded-2xl p-5 shadow-md">
          <Text className="text-lg font-bold text-[#1E3A8A]">
            🔹 AI Growth Suggestions
          </Text>
          <Text className="text-gray-600 mt-1">
            Actionable strategies to improve profitability.
          </Text>
        </View>
      </View>
    </View>
  );
}
