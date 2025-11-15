
import React from 'react';
import { View, Text, ScrollView } from 'react-native';

export default function Wallet() {
  const tx = [
    { id: 'TX-1', date: '2025-10-21', amount: -45.00, desc: 'JFK pickup' },
    { id: 'TX-2', date: '2025-10-22', amount: -89.00, desc: 'Luxury SUV hourly' },
  ];
  return (
    <ScrollView className="flex-1 bg-white px-6 pt-10">
      <Text className="text-3xl font-extrabold mb-2">Wallet</Text>
      <Text className="text-gray-500 mb-6">Recent activity</Text>
      {tx.map(t => (
        <View key={t.id} className="rounded-2xl border p-4 mb-3">
          <Text className="font-semibold">{t.date} — ${Math.abs(t.amount).toFixed(2)}</Text>
          <Text className="text-gray-600">{t.desc}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
