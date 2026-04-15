import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomTabParamList } from '@types_/navigation.types';
import { Colors } from '@theme';

// Layout stacks
import { HomeStack } from './HomeStack';
import { InvestorsStack } from './InvestorsStack';
import { EarningsStack } from './EarningsStack';
import { ProfileStack } from './ProfileStack';

const Tab = createBottomTabNavigator<BottomTabParamList>();

const TabIcon = ({ focused, color, iconName, label }: { focused: boolean; color: string; iconName: keyof typeof Ionicons.glyphMap; label: string }) => {
  return (
    <View style={[styles.tabIconContainer, focused && styles.tabIconContainerFocused]}>
      <Ionicons name={iconName} color={color} size={20} />
      <Text style={[styles.tabLabel, { color }, focused && styles.tabLabelFocused]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 16,
  },
  tabIconContainerFocused: {
    backgroundColor: Colors.accent.goldMuted,
  },
  tabLabel: {
    fontSize: 10,
    fontFamily: 'Inter_500Medium',
    marginTop: 4,
    letterSpacing: 0.5,
  },
  tabLabelFocused: {
    fontFamily: 'Inter_600SemiBold',
  },
});

export const BottomTabNavigator = () => {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false, // We'll render our own label inside the tab icon container
        tabBarStyle: {
          backgroundColor: Colors.background.primary,
          borderTopColor: Colors.border.subtle,
          height: 62 + insets.bottom,
          paddingBottom: Math.max(insets.bottom, 8),
          paddingTop: 8,
        },
        tabBarItemStyle: {
          paddingVertical: 2,
        },
        tabBarActiveTintColor: Colors.accent.gold,
        tabBarInactiveTintColor: Colors.text.secondary,
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStack}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon focused={focused} color={color} iconName="home" label="HOME" />
          ),
        }}
      />
      <Tab.Screen
        name="InvestorsTab"
        component={InvestorsStack}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon focused={focused} color={color} iconName="people" label="INVESTORS" />
          ),
        }}
      />
      <Tab.Screen
        name="EarningsTab"
        component={EarningsStack}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon focused={focused} color={color} iconName="wallet" label="EARNINGS" />
          ),
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileStack}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon focused={focused} color={color} iconName="person" label="PROFILE" />
          ),
        }}
      />
    </Tab.Navigator>
  );
};
