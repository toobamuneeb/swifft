
import React, { useEffect, useState } from 'react';
import { View, Text, Button as RNButton } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { Files, DriverDocs } from '../api/client';

export default function DriverDocsScreen(){
  const [docs, setDocs] = useState([]);
  async function load(){ const { data } = await DriverDocs.list(); setDocs(data) }
  useEffect(()=>{ load() }, [])

  async function pickAndUpload(){
    const res = await DocumentPicker.getDocumentAsync({});
    if(res.canceled) return;
    const file = res.assets[0];
    const { data: p } = await Files.presign(file.name, file.mimeType || 'application/octet-stream');
    const bin = await fetch(file.uri); const buf = await bin.blob();
    await fetch(p.upload_url, { method: 'PUT', body: buf, headers: { 'Content-Type': file.mimeType || 'application/octet-stream' } });
    await DriverDocs.add({ doc_type: 'license', key: p.key, url: p.public_url });
    await load();
  }

  return (
    <View className="flex-1 bg-white px-6 pt-10">
      <Text className="text-3xl font-extrabold mb-4">Driver Documents</Text>
      <RNButton title="Upload document" onPress={pickAndUpload} />
      {docs.map(d => (
        <View key={d.id} className="border rounded-2xl p-4 my-2">
          <Text className="font-semibold">{d.doc_type}</Text>
          <Text className="text-gray-600">{d.url}</Text>
        </View>
      ))}
    </View>
  )
}
