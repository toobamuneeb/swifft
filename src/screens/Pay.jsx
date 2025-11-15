
import React, { useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import Button from '../components/Button';
import { Payments } from '../api/client';
import { initPaymentSheet, presentPaymentSheet } from '@stripe/stripe-react-native';

export default function PayScreen(){
  const [amount, setAmount] = useState('2500');

  async function createAndPresent(){
    const cents = Math.max(50, Math.round(parseFloat(amount)));
    const { data } = await Payments.intent(cents, 'usd');
    const clientSecret = data.client_secret;
    await initPaymentSheet({ paymentIntentClientSecret: clientSecret });
    const res = await presentPaymentSheet();
    if(res.error){ alert(res.error.message) } else { alert('Payment complete!') }
  }

  return (
    <View className="flex-1 bg-white px-6 pt-10">
      <Text className="text-3xl font-extrabold mb-2">Payment Demo</Text>
      <Text className="text-gray-500 mb-6">Uses Stripe PaymentSheet</Text>
      <Text className="text-sm font-medium mb-1">Amount (cents)</Text>
      <TextInput className="border rounded-xl px-4 py-3 mb-6" value={amount} onChangeText={setAmount} keyboardType="numeric" />
      <Button title="Create & Pay" onPress={createAndPresent} />
    </View>
  )
}
