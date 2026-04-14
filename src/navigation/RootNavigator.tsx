import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { BottomTabNavigator } from './BottomTabNavigator';
import { Colors } from '@theme';

const navigationTheme = {
  dark: true,
  colors: {
    primary: Colors.accent.gold,
    background: Colors.background.primary,
    card: Colors.background.primary,
    text: Colors.text.primary,
    border: Colors.border.subtle,
    notification: Colors.accent.gold,
  },
  fonts: {
    regular: { fontFamily: 'Inter_400Regular', fontWeight: '400' },
    medium: { fontFamily: 'Inter_500Medium', fontWeight: '500' },
    bold: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
    heavy: { fontFamily: 'Inter_700Bold', fontWeight: '700' },
  } as any,
};

export const RootNavigator = () => {
  return (
    <NavigationContainer theme={navigationTheme}>
      <BottomTabNavigator />
    </NavigationContainer>
  );
};
