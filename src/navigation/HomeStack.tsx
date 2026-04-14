import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { HomeStackParamList } from '@types_/navigation.types';
import { HomeScreen } from '@screens/dashboard/HomeScreen';

const Stack = createStackNavigator<HomeStackParamList>();

export const HomeStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* We use a lazy import/placeholder for HomeScreen for now, it will be built next */}
      <Stack.Screen name="Home" component={HomeScreen} />
    </Stack.Navigator>
  );
};
