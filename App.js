import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './screens/HomeScreen';
import AddScreen from './screens/AddScreen';
import EditScreen from './screens/EditScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" backgroundColor="#1a1a2e" />
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#1a1a2e',
            elevation: 0,
            shadowOpacity: 0,
            borderBottomWidth: 0,
          },
          headerTintColor: '#e0e0ff',
          headerTitleStyle: {
            fontWeight: '700',
            fontSize: 20,
            letterSpacing: 0.5,
          },
          cardStyle: { backgroundColor: '#0f0f23' },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: '👥 Person Records' }}
        />
        <Stack.Screen
          name="Add"
          component={AddScreen}
          options={{ title: '➕ Add Person' }}
        />
        <Stack.Screen
          name="Edit"
          component={EditScreen}
          options={{ title: '✏️ Edit Person' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
