import React from 'react';
import { View, Text, Pressable, Platform } from 'react-native';
import { Tabs } from 'expo-router';
import { BlurView } from 'expo-blur';
import Animated, { useAnimatedStyle, withSpring, useSharedValue, useEffect } from 'react-native-reanimated';

function TabBarIcon({ name, focused, label }: { name: string, focused: boolean, label: string }) {
  const width = useSharedValue(focused ? 110 : 50);
  const opacity = useSharedValue(focused ? 1 : 0);

  React.useEffect(() => {
    width.value = withSpring(focused ? 110 : 50, { damping: 14, stiffness: 150 });
    opacity.value = withSpring(focused ? 1 : 0, { damping: 14, stiffness: 150 });
  }, [focused]);

  const containerStyle = useAnimatedStyle(() => ({
    width: width.value,
    backgroundColor: focused ? 'rgba(94, 92, 230, 0.15)' : 'transparent',
    borderColor: focused ? 'rgba(94, 92, 230, 0.3)' : 'transparent',
    borderWidth: 1,
  }));

  const textStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: opacity.value }],
    marginLeft: focused ? 6 : 0,
    display: opacity.value === 0 ? 'none' : 'flex'
  }));

  return (
    <Animated.View 
      style={containerStyle} 
      className="flex-row items-center justify-center h-12 rounded-full mt-2"
    >
      <Text className={`text-xl ${!focused && 'opacity-60'}`}>{name}</Text>
      <Animated.Text 
        style={textStyle} 
        className="text-brand-primary font-bold text-xs"
        numberOfLines={1}
      >
        {label}
      </Animated.Text>
    </Animated.View>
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
          left: 20,
          right: 20,
          elevation: 0,
          backgroundColor: 'transparent',
          borderTopWidth: 0,
          height: 72,
        },
        tabBarBackground: () => (
          <View className="flex-1 overflow-hidden rounded-[36px] border border-glass-border bg-midnight-light/80 shadow-2xl">
            <BlurView intensity={50} tint="dark" style={{ flex: 1 }} />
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
