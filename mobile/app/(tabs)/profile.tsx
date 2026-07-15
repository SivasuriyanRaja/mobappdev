import React from 'react';
import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../services/api';
import { GlassCard } from '../../components/ui/GlassCard';
import { AnimatedButton } from '../../components/ui/AnimatedButton';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../../store/authStore';
import Animated, { FadeInUp } from 'react-native-reanimated';

export default function ProfileScreen() {
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);

  const { data: profile, isLoading } = useQuery({
    queryKey: ['profile'],
    queryFn: async () => {
      const response = await api.get('/profile');
      return response.data.data;
    },
    enabled: !!user
  });

  return (
    <ScrollView className="flex-1 bg-midnight" contentContainerStyle={{ paddingBottom: 100 }}>
      <View className="px-6 pt-16">
        <Animated.View entering={FadeInUp.duration(600)} className="items-center mb-8">
          <View className="w-24 h-24 rounded-full bg-midnight-light border-2 border-brand-primary items-center justify-center mb-4">
            <Text className="text-4xl">👱‍♂️</Text>
          </View>
          <Text className="text-snow text-2xl font-bold">{user?.name || 'User'}</Text>
          <Text className="text-snow-muted text-base mt-1">{user?.email}</Text>
          {isLoading && <ActivityIndicator size="small" color="#5E5CE6" className="mt-2" />}
        </Animated.View>

        <Animated.View entering={FadeInUp.duration(600).delay(100)}>
          <Text className="text-snow-muted text-sm font-bold uppercase tracking-wider mb-4">Settings & Preferences</Text>
          
          <GlassCard className="mb-4 p-0 overflow-hidden">
            <View className="p-4 border-b border-glass-border flex-row justify-between items-center">
              <Text className="text-snow text-base">📄 Resume & AI Analysis</Text>
              <Text className="text-snow-muted">></Text>
            </View>
            <View className="p-4 border-b border-glass-border flex-row justify-between items-center">
              <Text className="text-snow text-base">🛡️ Account Security</Text>
              <Text className="text-snow-muted">></Text>
            </View>
            <View className="p-4 flex-row justify-between items-center">
              <Text className="text-snow text-base">🔔 Notifications</Text>
              <Text className="text-snow-muted">></Text>
            </View>
          </GlassCard>

          <AnimatedButton 
            title="Log Out" 
            variant="outline" 
            className="mt-6 border-brand-accent"
            onPress={() => {
              logout();
              router.replace('/login');
            }}
          />
        </Animated.View>
      </View>
    </ScrollView>
  );
}
