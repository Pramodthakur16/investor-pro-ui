import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { InvestorsStackParamList } from '@types_/navigation.types';
import { InvestorsScreen } from '@screens/investors/InvestorsScreen';
import { InvestorDetailScreen } from '@screens/investors/InvestorDetailScreen';

const Stack = createStackNavigator<InvestorsStackParamList>();

export const InvestorsStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="InvestorsList" component={InvestorsScreen} />
      <Stack.Screen name="InvestorDetail" component={InvestorDetailScreen} />
    </Stack.Navigator>
  );
};
