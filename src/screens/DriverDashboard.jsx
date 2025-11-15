
import React from 'react';
import { View, Text, ScrollView } from 'react-native';

export default function DriverDashboard() {
  const rides = [
    { id: 'RIDE-7781', pickup: 'Sunset Park', dropoff: 'JFK', time: '2025-11-03 10:00', pax: 2, vehicle: 'Standard SUV' }
  ];
  return (
    <ScrollView className="flex-1 bg-white px-6 pt-10">
      <Text className="text-3xl font-extrabold mb-2">Driver Dashboard</Text>
      <Text className="text-gray-500 mb-6">Assigned rides</Text>
      {rides.map(r => (
        <View key={r.id} className="rounded-2xl border p-4 mb-3">
          <Text className="font-semibold">{r.id}</Text>
          <Text className="text-gray-600">{r.pickup} → {r.dropoff}</Text>
          <Text className="text-gray-600">{r.time} — Pax {r.pax} — {r.vehicle}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
