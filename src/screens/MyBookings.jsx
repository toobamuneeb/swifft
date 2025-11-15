
import React from 'react';
import { View, Text, ScrollView } from 'react-native';

export default function MyBookings() {
  // Placeholder list
  const bookings = [
    { id: 'BKG-1001', date: '2025-11-03 10:00', from: 'Brooklyn', to: 'JFK', vehicle: 'EV Sedan', status: 'Pending' },
    { id: 'BKG-1002', date: '2025-11-05 08:30', from: 'LIC', to: 'Midtown', vehicle: 'Standard SUV', status: 'Confirmed' },
  ];

  return (
    <ScrollView className="flex-1 bg-white px-6 pt-10">
      <Text className="text-3xl font-extrabold mb-2">My Bookings</Text>
      <Text className="text-gray-500 mb-6">Manage upcoming trips</Text>
      {bookings.map(b => (
        <View key={b.id} className="rounded-2xl border p-4 mb-3">
          <Text className="font-semibold">{b.id} — {b.status}</Text>
          <Text className="text-gray-600">{b.date}</Text>
          <Text className="text-gray-600">{b.from} → {b.to}</Text>
          <Text className="text-gray-600">Vehicle: {b.vehicle}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
