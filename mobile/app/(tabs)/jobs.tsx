import React from 'react';
import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../services/api';
import { GlassCard } from '../../components/ui/GlassCard';
import { GlassInput } from '../../components/ui/GlassInput';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { AnimatedButton } from '../../components/ui/AnimatedButton';

export default function JobsScreen() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['jobs'],
    queryFn: async () => {
      const response = await api.get('/jobs');
      return response.data.data;
    }
  });

  const handleApply = async (jobId: string) => {
    try {
      await api.post(`/jobs/${jobId}/apply`);
      alert('Successfully applied to job!');
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to apply');
    }
  };
  return (
    <View className="flex-1 bg-midnight">
      <View className="px-6 pt-16 pb-4">
        <Text className="text-snow text-3xl font-bold mb-4">Search Jobs</Text>
        <GlassInput 
          placeholder="Search by title, skill, or company" 
          icon="🔍"
        />
        <View className="flex-row mt-2 space-x-2">
          <View className="bg-brand-primary px-4 py-2 rounded-full">
            <Text className="text-snow font-bold text-xs">For You</Text>
          </View>
          <View className="bg-midnight-light border border-glass-border px-4 py-2 rounded-full">
            <Text className="text-snow-muted text-xs">Remote</Text>
          </View>
          <View className="bg-midnight-light border border-glass-border px-4 py-2 rounded-full">
            <Text className="text-snow-muted text-xs">Full-Time</Text>
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 100 }}>
        <Animated.View entering={FadeInUp.duration(600).delay(100)}>
          <Text className="text-snow text-lg font-bold mb-4 mt-2">New Postings</Text>
          
          {isLoading && <ActivityIndicator size="large" color="#5E5CE6" />}
          
          {error && <Text className="text-brand-accent text-center">Failed to load jobs</Text>}

          {data?.map((job: any) => (
            <GlassCard key={job.id} className="mb-4 p-5">
              <View className="flex-row justify-between items-start mb-2">
                <View>
                  <Text className="text-snow text-lg font-bold">{job.title}</Text>
                  <Text className="text-snow-muted text-sm mt-1">{job.company?.name || 'Company'} • {job.location || 'Remote'}</Text>
                </View>
              </View>
              <Text className="text-snow-muted text-sm my-2">
                {job.description}
              </Text>
              <View className="flex-row flex-wrap mt-2">
                {job.skills?.map((skill: string) => (
                  <View key={skill} className="bg-midnight-light px-3 py-1 rounded-full mr-2 mb-2 border border-glass-border">
                    <Text className="text-snow-muted text-xs">{skill}</Text>
                  </View>
                ))}
              </View>
              <AnimatedButton title="Apply Now" className="py-2 mt-2" onPress={() => handleApply(job.id)} />
            </GlassCard>
          ))}
          
        </Animated.View>
      </ScrollView>
    </View>
  );
}
