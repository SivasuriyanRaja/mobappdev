import React from 'react';
import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../services/api';
import { GlassCard } from '../../components/ui/GlassCard';
import Animated, { FadeInUp } from 'react-native-reanimated';

export default function ApplicationsScreen() {
  const { data, isLoading } = useQuery({
    queryKey: ['applications'],
    queryFn: async () => {
      const response = await api.get('/jobs/applications/my');
      return response.data.data;
    }
  });
  return (
    <View className="flex-1 bg-midnight">
      <View className="px-6 pt-16 pb-4">
        <Text className="text-snow text-3xl font-bold">My Applications</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 100 }}>
        <Animated.View entering={FadeInUp.duration(600)}>
          
          {isLoading && <ActivityIndicator size="large" color="#5E5CE6" />}

          {data?.map((app: any) => (
            <GlassCard key={app.id} className={`mb-4 p-5 border-l-4 ${app.status === 'APPLIED' ? 'border-l-brand-accent' : 'border-l-brand-primary'}`}>
              <View className="flex-row justify-between items-start mb-2">
                <View>
                  <Text className="text-snow text-lg font-bold">{app.job?.title || 'Job'}</Text>
                  <Text className="text-snow-muted text-sm mt-1">{app.job?.company?.name || 'Company'}</Text>
                </View>
                <Text className={`${app.status === 'APPLIED' ? 'text-brand-accent' : 'text-brand-primary'} font-bold text-xs uppercase tracking-wider`}>
                  {app.status}
                </Text>
              </View>
              <Text className="text-snow-muted text-xs mt-2">Applied {new Date(app.createdAt).toLocaleDateString()}</Text>
            </GlassCard>
          ))}

          {!isLoading && data?.length === 0 && (
            <Text className="text-snow-muted text-center mt-10">You haven't applied to any jobs yet.</Text>
          )}

        </Animated.View>
      </ScrollView>
    </View>
  );
}
