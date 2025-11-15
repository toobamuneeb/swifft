import './global.css';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import Login from './src/screens/Login';
import Home from './src/screens/Home';
import BookRide from './src/screens/BookRide';
import MyBookings from './src/screens/MyBookings';
import RideTracking from './src/screens/RideTracking';
import DriverDashboard from './src/screens/DriverDashboard';
import Fleet from './src/screens/Fleet';
import Wallet from './src/screens/Wallet';
import Support from './src/screens/Support';
import DriverDocs from './src/screens/DriverDocs';
import Pay from './src/screens/Pay';

const Stack = createNativeStackNavigator();
const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <NavigationContainer>
        <SafeAreaView style={{ flex: 1 }}>
          <StatusBar style="dark" />
          <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Home" component={Home} />
            <Stack.Screen name="BookRide" component={BookRide} />
            <Stack.Screen name="MyBookings" component={MyBookings} />
            <Stack.Screen name="RideTracking" component={RideTracking} />
            <Stack.Screen name="DriverDashboard" component={DriverDashboard} />
            <Stack.Screen name="Fleet" component={Fleet} />
            <Stack.Screen name="Wallet" component={Wallet} />
            <Stack.Screen name="Support" component={Support} />
            <Stack.Screen name="DriverDocs" component={DriverDocs} />
            <Stack.Screen name="Pay" component={Pay} />
          </Stack.Navigator>
        </SafeAreaView>
      </NavigationContainer>
    </QueryClientProvider>
  );
}
