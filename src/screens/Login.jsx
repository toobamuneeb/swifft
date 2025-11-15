
import React, { useState } from 'react';
import { View, Text, TextInput,Image, ScrollView } from 'react-native';
import Button from '../components/Button';
import { Auth, setTokens } from '../api/client';

export default function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function submit(){
    // const { data } = await Auth.login({ email, password });
    // setTokens(data.access_token, data.refresh_token);
    navigation.replace('Home');
  }

  return (
    <ScrollView>
    <View className="flex-1 bg-white px-6 pt-20">
 <View className="items-center">
      <Image
        className="h-60 w-60"
        resizeMode="cover"
        source={require('./../../assets/splash.png')}
      />
    </View>
      <Text className="text-4xl font-extrabold mb-2">Welcome to SWIFFT</Text>
      <Text className="text-gray-500 mb-6">Sign in to continue</Text>
      <Text className="text-sm font-medium mb-1">Email</Text>
      <TextInput className="border rounded-xl px-4 py-3 mb-3" placeholder="you@example.com" value={email} onChangeText={setEmail} />
      <Text className="text-sm font-medium mb-1">Password</Text>
      <TextInput className="border rounded-xl px-4 py-3 mb-6" secureTextEntry placeholder="••••••••" value={password} onChangeText={setPassword} />
      <Button title="Sign In" onPress={submit} />
    </View>
    </ScrollView>
  );
}
