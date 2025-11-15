
import React, { useEffect, useRef, useState } from 'react';
import { View, Text } from 'react-native';

export default function RideTracking() {
  const [events, setEvents] = useState([]);
  const wsRef = useRef(null);
  const rideId = 'demo-ride-1';

  useEffect(() => {
    const http = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000/api';
    const base = http.replace('/api','').replace('http','ws');
    const ws = new WebSocket(`${base}/api/rides/ws/${rideId}`);
    wsRef.current = ws;
    ws.onmessage = (ev) => {
      try { const msg = JSON.parse(ev.data); setEvents(e => [msg, ...e].slice(0, 20)); } catch {}
    };
    ws.onopen = () => ws.send(JSON.stringify({ hello: 'client-connected' }));
    return () => ws.close();
  }, []);

  return (
    <View className="flex-1 bg-white px-6 pt-10">
      <Text className="text-3xl font-extrabold mb-2">Ride Tracking</Text>
      <Text className="text-gray-500 mb-4">Live events (demo room: {rideId})</Text>
      <View className="rounded-2xl border h-96 p-3">
        {events.map((e, i) => <Text key={i} className="text-xs text-gray-600">{JSON.stringify(e)}</Text>)}
      </View>
    </View>
  );
}
