import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Text } from 'react-native';

import RingkasanMatkulScreen from './screens/RingkasanMatkulScreen';
import DaftarPertemuanScreen from './screens/DaftarPertemuanScreen';
import JadwalMingguanScreen from './screens/JadwalMingguanScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: '#8C7AE6',
          tabBarInactiveTintColor: '#C9C3DB',
          tabBarStyle: { borderTopWidth: 0.5, borderTopColor: '#F0E9FB', backgroundColor: '#FFFFFF' },
          tabBarIcon: ({ color }) => {
            const icons = {
              Ringkasan: '📚',
              Pertemuan: '🗂️',
              Mingguan: '🗓️',
            };
            return <Text style={{ fontSize: 18, color }}>{icons[route.name]}</Text>;
          },
        })}
      >
        <Tab.Screen
          name="Ringkasan"
          component={RingkasanMatkulScreen}
          options={{ title: 'Ringkasan' }}
        />
        <Tab.Screen
          name="Pertemuan"
          component={DaftarPertemuanScreen}
          options={{ title: 'Pertemuan' }}
        />
        <Tab.Screen
          name="Mingguan"
          component={JadwalMingguanScreen}
          options={{ title: 'Mingguan' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
