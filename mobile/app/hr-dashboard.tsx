import React from 'react';
import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { api } from '../services/api';
import { GlassCard } from '../components/ui/GlassCard';
import { AnimatedButton } from '../components/ui/AnimatedButton';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../store/authStore';

export default function HRDashboardScreen() {
  const { data, isLoading } = useQuery({
    queryKey: ['hr-dashboard'],
    queryFn: async () => {
      const response = await api.get('/hr/dashboard');
      return response.data.data;
    }
  });

  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);
  return (
    <ScrollView className="flex-1 bg-midnight" contentContainerStyle={{ paddingBottom: 100 }}>
      <View className="px-6 pt-16">
        <View className="flex-row justify-between items-center mb-8">
          <View>
            <Text className="text-snow-muted text-sm uppercase tracking-wider">HR Portal</Text>
            <Text className="text-snow text-3xl font-bold">Overview</Text>
          </View>
          <View className="w-12 h-12 rounded-full bg-brand-primary items-center justify-center">
            <Text className="text-snow text-xl font-bold">+</Text>
          </View>
        </View>

        <Animated.View entering={FadeInUp.duration(600)}>
          {isLoading && <ActivityIndicator size="large" color="#5E5CE6" className="mb-4" />}
          
          <View className="flex-row space-x-4 mb-6">
            <GlassCard className="flex-1 p-5 border-t-2 border-t-brand-primary">
              <Text className="text-snow-muted text-xs font-bold uppercase mb-1">Open Roles</Text>
              <Text className="text-snow text-3xl font-bold">{data?.openRoles || 0}</Text>
            </GlassCard>
            <GlassCard className="flex-1 p-5 border-t-2 border-t-brand-secondary">
              <Text className="text-snow-muted text-xs font-bold uppercase mb-1">Top Matches</Text>
              <Text className="text-snow text-3xl font-bold">{data?.topMatches || 0}</Text>
            </GlassCard>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInUp.duration(600).delay(100)}>
          <Text className="text-snow text-xl font-bold mb-4">Active Pipelines</Text>
          
          {data?.jobs?.map((job: any) => (
            <GlassCard key={job.id} className="mb-4 p-5 border-l-4 border-l-brand-primary">
              <View className="flex-row justify-between items-start mb-4">
                <View>
                  <Text className="text-snow text-lg font-bold">{job.title}</Text>
                  <Text className="text-snow-muted text-sm mt-1">{job.applications?.length || 0} Candidates</Text>
                </View>
              </View>
              <View className="h-2 bg-midnight-light rounded-full mb-4 overflow-hidden flex-row">
                <View className="h-full bg-brand-secondary w-[20%] border-r border-midnight" />
                <View className="h-full bg-brand-primary w-[50%] border-r border-midnight" />
                <View className="h-full bg-glass-border w-[30%]" />
              </View>
              <View className="flex-row justify-between items-center">
                <Text className="text-snow-muted text-xs font-bold">Pipeline View</Text>
              </View>
            </GlassCard>
          ))}

          {!isLoading && data?.jobs?.length === 0 && (
            <Text className="text-snow-muted text-center mt-4">You have not posted any jobs yet.</Text>
          )}

        </Animated.View>

        <AnimatedButton 
          title="Log Out" 
          variant="outline" 
          className="mt-6 mb-8 border-brand-accent"
          onPress={() => {
            logout();
            router.replace('/login');
          }}
        />

      </View>
    </ScrollView>
  );
}
