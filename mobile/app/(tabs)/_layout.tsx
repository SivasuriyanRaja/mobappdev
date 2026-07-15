import React from 'react';
import { View, Text, Pressable, Platform } from 'react-native';
import { Tabs } from 'expo-router';
import { BlurView } from 'expo-blur';
import Animated, { useAnimatedStyle, withSpring, useSharedValue, useEffect } from 'react-native-reanimated';

function TabBarIcon({ name, focused, label }: { name: string, focused: boolean, label: string }) {
  const scale = useSharedValue(focused ? 1.2 : 1);

  React.useEffect(() => {
    scale.value = withSpring(focused ? 1.2 : 1);
  }, [focused]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <View className="items-center justify-center pt-2">
      <Animated.Text style={animatedStyle} className="text-2xl mb-1">{name}</Animated.Text>
      <Text className={`text-xs ${focused ? 'text-brand-primary font-bold' : 'text-snow-muted'}`}>
        {label}
      </Text>
      {focused && (
        <View className="w-1 h-1 rounded-full bg-brand-primary mt-1 absolute -bottom-3" />
      )}
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          position: 'absolute',
          bottom: Platform.OS === 'ios' ? 24 : 16,
          left: 24,
          right: 24,
          elevation: 0,
          backgroundColor: 'transparent',
          borderTopWidth: 0,
          height: 70,
        },
        tabBarBackground: () => (
          <View className="flex-1 overflow-hidden rounded-3xl border border-glass-border bg-glass-light shadow-lg">
            <BlurView intensity={30} tint="dark" style={{ flex: 1 }} />
          </View>
        ),
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => <TabBarIcon name="🏠" focused={focused} label="Home" />,
        }}
      />
      <Tabs.Screen
        name="jobs"
        options={{
          tabBarIcon: ({ focused }) => <TabBarIcon name="💼" focused={focused} label="Jobs" />,
        }}
      />
      <Tabs.Screen
        name="applications"
        options={{
          tabBarIcon: ({ focused }) => <TabBarIcon name="📋" focused={focused} label="Track" />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => <TabBarIcon name="👤" focused={focused} label="Profile" />,
        }}
      />
    </Tabs>
  );
}
