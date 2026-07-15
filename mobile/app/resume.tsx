import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { GlassCard } from '../components/ui/GlassCard';
import { AnimatedButton } from '../components/ui/AnimatedButton';

export default function ResumeBuilderScreen() {
  const router = useRouter();

  return (
    <ScrollView className="flex-1 bg-midnight" contentContainerStyle={{ paddingBottom: 100 }}>
      <View className="px-6 pt-16">
        <View className="flex-row items-center justify-between mb-8">
          <Text className="text-snow text-2xl font-bold" onPress={() => router.back()}>← Resume Management</Text>
        </View>

        <Animated.View entering={FadeInUp.duration(600)}>
          <GlassCard className="p-8 items-center border-dashed border-2 border-brand-primary mb-8 bg-brand-primary/5">
            <Text className="text-6xl mb-4">📄</Text>
            <Text className="text-snow text-lg font-bold text-center mb-2">Upload Resume (PDF)</Text>
            <Text className="text-snow-muted text-sm text-center mb-6">
              Our AI engine uses advanced OCR to instantly extract all your skills and experiences.
            </Text>
            <AnimatedButton title="Select File" className="px-8" />
          </GlassCard>
        </Animated.View>

        <Animated.View entering={FadeInUp.duration(600).delay(100)}>
          <View className="flex-row items-center mb-6">
            <View className="flex-1 h-[1px] bg-glass-border" />
            <Text className="text-snow-muted mx-4 font-bold">OR BUILD MANUALLY</Text>
            <View className="flex-1 h-[1px] bg-glass-border" />
          </View>

          <GlassCard className="mb-4 p-5">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-snow text-lg font-bold">Experience</Text>
              <Text className="text-brand-primary font-bold">+ Add</Text>
            </View>
            <View className="border-l-2 border-glass-border pl-4 ml-2 mb-2">
              <Text className="text-snow font-bold">Software Engineer</Text>
              <Text className="text-snow-muted text-sm mb-1">InnovateAI • 2023 - Present</Text>
            </View>
          </GlassCard>

          <GlassCard className="mb-4 p-5">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-snow text-lg font-bold">Education</Text>
              <Text className="text-brand-primary font-bold">+ Add</Text>
            </View>
            <View className="border-l-2 border-glass-border pl-4 ml-2">
              <Text className="text-snow font-bold">B.S. Computer Science</Text>
              <Text className="text-snow-muted text-sm">Tech University • 2019 - 2023</Text>
            </View>
          </GlassCard>
        </Animated.View>
      </View>
    </ScrollView>
  );
}
