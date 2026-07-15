import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeIn, FadeOut, runOnJS } from 'react-native-reanimated';

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/onboarding');
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View className="flex-1 bg-midnight items-center justify-center">
      <Animated.View entering={FadeIn.duration(1000)} exiting={FadeOut.duration(500)} className="items-center">
        <View className="w-24 h-24 rounded-3xl bg-brand-primary opacity-20 absolute" />
        <View className="w-20 h-20 rounded-2xl bg-brand-primary items-center justify-center blur-sm">
          <Text className="text-snow text-4xl font-bold">T</Text>
        </View>
        <Text className="text-snow text-3xl font-bold mt-6 tracking-wider">TalentIQ AI</Text>
        <Text className="text-snow-muted text-sm mt-2 tracking-widest">PRECISION HIRING</Text>
      </Animated.View>
    </View>
  );
}
