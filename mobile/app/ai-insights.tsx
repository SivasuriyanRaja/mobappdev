import React from 'react';
import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { api } from '../services/api';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { GlassCard } from '../components/ui/GlassCard';
import { AnimatedButton } from '../components/ui/AnimatedButton';

export default function AIInsightsScreen() {
  const router = useRouter();
  const { jobId } = useLocalSearchParams<{ jobId: string }>();

  // If no jobId is passed (e.g. accessed from sidebar directly), we'll gracefully handle it 
  // by either asking them to select a job, or falling back. For MVP demo, we'll fetch jobs and pick the first one if missing.
  
  const { data: analysis, isLoading, error } = useQuery({
    queryKey: ['ai-insights', jobId],
    queryFn: async () => {
      let targetJobId = jobId;
      if (!targetJobId) {
        // Fallback for demo purposes to pick any job
        const jobsRes = await api.get('/jobs');
        if (jobsRes.data.data.length > 0) {
          targetJobId = jobsRes.data.data[0].id;
        } else {
          throw new Error('No jobs available to analyze against');
        }
      }
      const response = await api.get(`/ai/match/${targetJobId}`);
      return response.data.data;
    }
  });

  return (
    <ScrollView className="flex-1 bg-midnight" contentContainerStyle={{ paddingBottom: 100 }}>
      <View className="px-6 pt-16">
        <View className="flex-row items-center justify-between mb-8">
          <Text className="text-snow text-2xl font-bold" onPress={() => router.back()}>← AI Insights</Text>
        </View>

        {isLoading && <ActivityIndicator size="large" color="#5E5CE6" className="mt-10" />}
        {error && <Text className="text-brand-accent text-center mt-10">Failed to load AI Insights. Please make sure you have a profile.</Text>}

        {analysis && (
          <>
            <Animated.View entering={FadeInUp.duration(600)}>
              <View className="items-center mb-8">
                <View className="w-40 h-40 rounded-full border-4 border-brand-primary items-center justify-center mb-4 relative">
                  <Text className="text-snow text-5xl font-bold">{analysis.matchScore}</Text>
                  <Text className="text-brand-primary text-sm font-bold absolute bottom-6">SCORE</Text>
                </View>
                <Text className="text-snow text-lg font-semibold text-center mt-2">{analysis.jobTitle}</Text>
                <Text className="text-snow-muted text-sm text-center mt-2 px-4">
                  Our AI engine parsed your resume against the requirements for this role.
                </Text>
              </View>
            </Animated.View>

            <Animated.View entering={FadeInUp.duration(600).delay(100)}>
              <Text className="text-snow text-xl font-bold mb-4">Strengths</Text>
              <View className="flex-row flex-wrap mb-6">
                {analysis.strengths.length > 0 ? analysis.strengths.map((strength: string) => (
                  <View key={strength} className="bg-brand-secondary/20 border border-brand-secondary/40 px-4 py-2 rounded-full mr-2 mb-2">
                    <Text className="text-brand-secondary text-sm font-bold">✓ {strength}</Text>
                  </View>
                )) : <Text className="text-snow-muted text-sm mb-4">No direct matches found.</Text>}
              </View>

              <Text className="text-snow text-xl font-bold mb-4">Missing Skills (Gap Analysis)</Text>
              <View className="flex-row flex-wrap mb-8">
                {analysis.missingSkills.length > 0 ? analysis.missingSkills.map((gap: string) => (
                  <View key={gap} className="bg-brand-accent/20 border border-brand-accent/40 px-4 py-2 rounded-full mr-2 mb-2">
                    <Text className="text-brand-accent text-sm font-bold">⚠ {gap}</Text>
                  </View>
                )) : <Text className="text-brand-secondary text-sm font-bold mb-4">Perfect match! No gaps detected.</Text>}
              </View>
            </Animated.View>

            <Animated.View entering={FadeInUp.duration(600).delay(200)}>
              <GlassCard className="p-6 border-brand-primary">
                <Text className="text-snow text-lg font-bold mb-2">AI Recommendation</Text>
                <Text className="text-snow-muted text-sm leading-relaxed mb-4">
                  {analysis.recommendation}
                </Text>
                <AnimatedButton title="Update Profile" onPress={() => router.push('/profile')} />
              </GlassCard>
            </Animated.View>
          </>
        )}

      </View>
    </ScrollView>
  );
}
