import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { EarningsStackParamList } from '@types_/navigation.types';
import { CommissionsScreen } from '@screens/commissions/CommissionsScreen';

const Stack = createStackNavigator<EarningsStackParamList>();

export const EarningsStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Commissions" component={CommissionsScreen} />
    </Stack.Navigator>
  );
};
