
import React from 'react';
import { View, Text } from 'react-native';

export default function ScreenHeader({ title, subtitle }) {
  return (
    <View className="mb-6">
      <Text className="text-3xl font-extrabold text-black">{title}</Text>
      {subtitle ? <Text className="text-gray-500 mt-1">{subtitle}</Text> : null}
    </View>
  );
}
