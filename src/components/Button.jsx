
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

export default function Button({ title, onPress, className }) {
  return (
    <TouchableOpacity onPress={onPress} className={`bg-black rounded-2xl px-5 py-3 ${className || ''}`}>
      <Text className="text-white font-semibold text-center">{title}</Text>
    </TouchableOpacity>
  );
}
