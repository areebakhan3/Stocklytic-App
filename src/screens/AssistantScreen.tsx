import React from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";

export default function AssistantScreen() {
  return (
    <View className="flex-1 bg-white px-6 py-8">
      <Text className="text-2xl font-extrabold text-[#1E3A8A] mb-4">
        🤖 Business Assistant
      </Text>
      <View className="flex-1 bg-gray-100 rounded-xl p-5 shadow-md">
        <Text className="text-gray-600 italic">
          Ask me anything about your business...
        </Text>
      </View>
      <View className="flex-row items-center mt-4">
        <TextInput
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2"
          placeholder="Type your question..."
        />
        <TouchableOpacity className="ml-2 bg-[#22C55E] px-4 py-2 rounded-lg">
          <Text className="text-white font-semibold">Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
