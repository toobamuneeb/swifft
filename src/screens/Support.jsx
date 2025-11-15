
import React, { useState } from 'react';
import { View, Text, TextInput, Alert } from 'react-native';
import Button from '../components/Button';

export default function Support() {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  return (
    <View className="flex-1 bg-white px-6 pt-10">
      <Text className="text-3xl font-extrabold mb-2">Support</Text>
      <Text className="text-gray-500 mb-6">24/7 dispatch</Text>
      <Text className="text-sm font-medium mb-1">Subject</Text>
      <TextInput className="border rounded-xl px-4 py-3 mb-3" placeholder="Billing / Booking / App issue" value={subject} onChangeText={setSubject} />
      <Text className="text-sm font-medium mb-1">Message</Text>
      <TextInput className="border rounded-xl px-4 py-3 mb-6" placeholder="How can we help?" value={message} onChangeText={setMessage} multiline numberOfLines={5} />
      <Button title="Send" onPress={() => Alert.alert('Sent', 'Our team will respond shortly.')} />
    </View>
  );
}
