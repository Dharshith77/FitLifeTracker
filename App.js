import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AddActivityScreen from './src/screens/AddActivityScreen';
import ActivityHistoryScreen from './src/screens/ActivityHistoryScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#1D4ED8',
          tabBarInactiveTintColor: '#64748B',
          tabBarIconStyle: { display: 'none' },
          tabBarLabelStyle: {
            fontSize: 13,
            fontWeight: '600',
            marginBottom: 12,
          },
          tabBarStyle: {
            height: 56,
            backgroundColor: '#FFFFFF',
            borderTopColor: '#E2E8F0',
          },
        }}
      >
        <Tab.Screen name="Add Activity" component={AddActivityScreen} />
        <Tab.Screen name="Activity History" component={ActivityHistoryScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
