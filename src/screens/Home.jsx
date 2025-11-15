
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import Button from '../components/Button';

export default function Home({ navigation }) {
  return (
    <ScrollView className="flex-1 bg-white px-6 pt-10">
      <Text className="text-4xl font-extrabold">Good day 👋</Text>
      <Text className="text-gray-500 mt-1 mb-6">Where are we driving today?</Text>

      <View className="rounded-2xl border p-5 mb-4">
        <Text className="font-semibold mb-2">Book a Ride</Text>
        <Text className="text-gray-600 mb-3">Chauffeur or self-drive—standard to luxury SUVs.</Text>
        <Button title="Book a Ride" onPress={() => navigation.navigate('BookRide')} />
      </View>

      <View className="rounded-2xl border p-5 mb-4">
        <Text className="font-semibold mb-2">My Bookings</Text>
        <Text className="text-gray-600 mb-3">View and manage upcoming trips.</Text>
        <Button title="Open Bookings" onPress={() => navigation.navigate('MyBookings')} />
      </View>

      <View className="rounded-2xl border p-5 mb-4">
        <Text className="font-semibold mb-2">Driver Dashboard</Text>
        <Text className="text-gray-600 mb-3">For approved drivers to see assigned rides.</Text>
        <Button title="Open Driver" onPress={() => navigation.navigate('DriverDashboard')} />
      </View>

      <View className="rounded-2xl border p-5 mb-10">
        <Text className="font-semibold mb-2">Support</Text>
        <Text className="text-gray-600 mb-3">Contact dispatch 24/7.</Text>
        <Button title="Contact Support" onPress={() => navigation.navigate('Support')} />
      </View>
    <View className="rounded-2xl border p-5 mb-10">
        <Text className="font-semibold mb-2">Payment Demo</Text>
        <Text className="text-gray-600 mb-3">Create an intent & confirm via Stripe SDK.</Text>
        <Button title="Open Payments" onPress={() => navigation.navigate('Pay')} />
      </View>
    </ScrollView>
  );
}
