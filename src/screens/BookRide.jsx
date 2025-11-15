
import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, Alert } from 'react-native';
import Button from '../components/Button';

export default function BookRide({ navigation }) {
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [date, setDate] = useState('');
  const [passengers, setPassengers] = useState('1');
  const [vehicleType, setVehicleType] = useState('Standard SUV');

  return (
    <ScrollView className="flex-1 bg-white px-6 pt-10">
      <Text className="text-3xl font-extrabold mb-2">Book a Ride</Text>
      <Text className="text-gray-500 mb-6">Tell us what you need</Text>

      <Text className="text-sm font-medium mb-1">Pickup</Text>
      <TextInput className="border rounded-xl px-4 py-3 mb-3" placeholder="Address" value={pickup} onChangeText={setPickup} />
      <Text className="text-sm font-medium mb-1">Dropoff</Text>
      <TextInput className="border rounded-xl px-4 py-3 mb-3" placeholder="Address" value={dropoff} onChangeText={setDropoff} />
      <Text className="text-sm font-medium mb-1">Date & Time</Text>
      <TextInput className="border rounded-xl px-4 py-3 mb-3" placeholder="YYYY-MM-DD HH:mm" value={date} onChangeText={setDate} />
      <Text className="text-sm font-medium mb-1">Passengers</Text>
      <TextInput className="border rounded-xl px-4 py-3 mb-3" placeholder="1" keyboardType="numeric" value={passengers} onChangeText={setPassengers} />
      <Text className="text-sm font-medium mb-1">Vehicle Type</Text>
      <TextInput className="border rounded-xl px-4 py-3 mb-6" placeholder="EV Sedan / Hybrid / Standard SUV / Luxury SUV / Van" value={vehicleType} onChangeText={setVehicleType} />

      <Button title="Request Quote" onPress={() => { Alert.alert('Request sent', 'Dispatch will confirm shortly.'); navigation.navigate('MyBookings'); }} />
    </ScrollView>
  );
}
