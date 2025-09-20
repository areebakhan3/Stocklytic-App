import React from "react";
import { View, Text } from "react-native";

export default function ForecastScreen() {
  return (
    <View className="flex-1 bg-white px-6 py-8">
      <Text className="text-2xl font-extrabold text-[#1E3A8A] mb-4">
        📊 Demand Forecasting
      </Text>
      <View className="bg-gray-100 rounded-xl p-5 shadow-md">
        <Text className="text-lg font-semibold text-gray-800">
          Top-Selling Product: Baby Rompers 👕
        </Text>
        <Text className="text-gray-600 mt-2">
          Predicted demand next month: +25%
        </Text>
      </View>
    </View>
  );
}
