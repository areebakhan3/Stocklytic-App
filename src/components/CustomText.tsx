import React from "react";
import { Text } from "react-native";

type Props = {
  text: string;
};

export default function CustomText({ text }: Props) {
  return <Text className="text-green-600 text-lg mt-2">{text}</Text>;
}
