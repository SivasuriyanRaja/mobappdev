import React from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { GlassCard } from '../components/ui/GlassCard';
import { AnimatedButton } from '../components/ui/AnimatedButton';

export default function RoleSelectionScreen() {
  const router = useRouter();

  const handleSelectRole = (role: 'JOB_SEEKER' | 'HR') => {
    router.push({ pathname: '/register', params: { role } });
  };

  return (
    <View className="flex-1 bg-midnight px-6 pt-24 pb-12">
      <Animated.View entering={FadeInUp.duration(600).delay(200)}>
        <Text className="text-snow text-3xl font-bold mb-2">Welcome to TalentIQ</Text>
        <Text className="text-snow-muted text-lg mb-12">How do you want to use the platform?</Text>

        <GlassCard className="mb-6 p-6">
          <View className="flex-row items-center mb-4">
            <Text className="text-4xl mr-4">💼</Text>
            <View>
              <Text className="text-snow text-xl font-bold">I'm looking for a Job</Text>
              <Text className="text-snow-muted text-sm mt-1">Take assessments and get hired</Text>
            </View>
          </View>
          <AnimatedButton 
            title="Continue as Job Seeker" 
            onPress={() => handleSelectRole('JOB_SEEKER')} 
            className="mt-4"
          />
        </GlassCard>

        <GlassCard className="p-6">
          <View className="flex-row items-center mb-4">
            <Text className="text-4xl mr-4">🏢</Text>
            <View>
              <Text className="text-snow text-xl font-bold">I'm hiring Talent</Text>
              <Text className="text-snow-muted text-sm mt-1">Find pre-vetted top candidates</Text>
            </View>
          </View>
          <AnimatedButton 
            title="Continue as HR" 
            variant="secondary"
            onPress={() => handleSelectRole('HR')} 
            className="mt-4"
          />
        </GlassCard>

        <View className="mt-auto items-center flex-row justify-center">
          <Text className="text-snow-muted">Already have an account? </Text>
          <Text 
            className="text-brand-primary font-bold" 
            onPress={() => router.push('/login')}
          >
            Log in
          </Text>
        </View>
      </Animated.View>
    </View>
  );
}
