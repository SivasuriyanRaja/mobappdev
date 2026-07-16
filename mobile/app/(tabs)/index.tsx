import React from 'react';
import { View, Text, ScrollView, RefreshControl } from 'react-native';
import { GlassCard } from '../../components/ui/GlassCard';
import { AnimatedButton } from '../../components/ui/AnimatedButton';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { useRouter } from 'expo-router';

export default function JobSeekerDashboard() {
  const router = useRouter();

  return (
    <ScrollView 
      className="flex-1 bg-midnight"
      contentContainerStyle={{ paddingBottom: 100 }} // padding for floating tab bar
    >
      <View className="px-6 pt-16">
        <View className="flex-row justify-between items-center mb-8">
          <View>
            <Text className="text-snow-muted text-sm uppercase tracking-wider">Welcome back,</Text>
            <Text className="text-snow text-3xl font-bold">Alex Doe</Text>
          </View>
          <View className="w-12 h-12 rounded-full bg-glass-light border border-glass-border items-center justify-center">
            <Text className="text-xl">🔔</Text>
            <View className="absolute top-0 right-0 w-3 h-3 bg-brand-accent rounded-full border-2 border-midnight" />
          </View>
        </View>

        <Animated.View entering={FadeInUp.duration(600).delay(100)}>
          <GlassCard className="mb-6 p-6 border-brand-primary/30">
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-snow text-lg font-bold">AI Resume Score</Text>
              <Text className="text-brand-secondary text-2xl font-bold">85%</Text>
            </View>
            <View className="h-2 bg-midnight-light rounded-full mb-4 overflow-hidden">
              <View className="h-full bg-brand-secondary w-[85%] rounded-full" />
            </View>
            <Text className="text-snow-muted text-sm mb-4">Your profile matches 42 open roles highly recommended for your skillset.</Text>
            <AnimatedButton title="View AI Insights" variant="outline" className="py-3" onPress={() => router.push('/ai-insights')} />
          </GlassCard>
        </Animated.View>

        <Animated.View entering={FadeInUp.duration(600).delay(200)}>
          <Text className="text-snow text-xl font-bold mb-4">Recommended Jobs</Text>
          
          <GlassCard className="mb-4 p-5">
            <View className="flex-row justify-between items-start mb-2">
              <View>
                <Text className="text-snow text-lg font-bold">Senior Frontend Engineer</Text>
                <Text className="text-snow-muted text-sm mt-1">TechVision Inc. • Remote</Text>
              </View>
              <View className="bg-brand-primary/20 px-2 py-1 rounded-md">
                <Text className="text-brand-primary text-xs font-bold">92% Match</Text>
              </View>
            </View>
            <View className="flex-row flex-wrap mt-2 mb-4">
              {['React', 'TypeScript', 'Expo'].map(skill => (
                <View key={skill} className="bg-midnight-light px-3 py-1 rounded-full mr-2 mb-2 border border-glass-border">
                  <Text className="text-snow-muted text-xs">{skill}</Text>
                </View>
              ))}
            </View>
            <AnimatedButton title="Apply Now" className="py-3" onPress={() => router.push('/jobs')} />
          </GlassCard>
          
          <GlassCard className="mb-4 p-5">
            <View className="flex-row justify-between items-start mb-2">
              <View>
                <Text className="text-snow text-lg font-bold">Full Stack Developer</Text>
                <Text className="text-snow-muted text-sm mt-1">InnovateAI • San Francisco</Text>
              </View>
              <View className="bg-brand-accent/20 px-2 py-1 rounded-md">
                <Text className="text-brand-accent text-xs font-bold">88% Match</Text>
              </View>
            </View>
            <View className="flex-row flex-wrap mt-2 mb-4">
              {['Node.js', 'React Native', 'MongoDB'].map(skill => (
                <View key={skill} className="bg-midnight-light px-3 py-1 rounded-full mr-2 mb-2 border border-glass-border">
                  <Text className="text-snow-muted text-xs">{skill}</Text>
                </View>
              ))}
            </View>
            <AnimatedButton title="Apply Now" variant="secondary" className="py-3" onPress={() => router.push('/jobs')} />
          </GlassCard>

        </Animated.View>
      </View>
    </ScrollView>
  );
}
