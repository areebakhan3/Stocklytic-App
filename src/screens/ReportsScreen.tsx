import React from "react";
import { View, Text } from "react-native";

export default function ReportsScreen() {
  return (
    <View className="flex-1 bg-white px-6 py-8">
      <Text className="text-2xl font-extrabold text-[#1E3A8A] mb-4">
        📑 Business Reports
      </Text>
      <View className="bg-gray-100 rounded-xl p-5 shadow-md">
        <Text className="text-lg font-semibold text-gray-800">
          Monthly Report
        </Text>
        <Text className="text-gray-600 mt-2">
          Profit: $12,450 | Expenses: $8,300 | Growth: +15%
        </Text>
      </View>

      <View className="bg-gray-100 rounded-xl p-5 shadow-md mt-4">
        <Text className="text-lg font-semibold text-gray-800">
          Yearly Summary
        </Text>
        <Text className="text-gray-600 mt-2">
          Total Sales: $150,000 | Net Profit: $45,000 | Growth: +20%
        </Text>
      </View>
    </View>
  );
}
