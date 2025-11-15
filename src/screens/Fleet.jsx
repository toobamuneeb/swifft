
import React from 'react';
import { View, Text, ScrollView } from 'react-native';

export default function Fleet() {
  const fleet = ['EV Sedan', 'Hybrid Sedan', 'Standard SUV', 'Luxury SUV', 'Passenger Van'];
  return (
    <ScrollView className="flex-1 bg-white px-6 pt-10">
      <Text className="text-3xl font-extrabold mb-2">Fleet</Text>
      <Text className="text-gray-500 mb-6">Available categories</Text>
      {fleet.map((f, i) => (
        <View key={i} className="rounded-2xl border p-4 mb-3">
          <Text className="font-semibold">{f}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
