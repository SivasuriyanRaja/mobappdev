import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Candidates() {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="px-5 pt-4 pb-2">
        <Text className="text-text font-bold text-2xl mb-1">Senior Frontend Engineer</Text>
        <Text className="text-textMuted text-sm">34 Candidates • 12 Shortlisted</Text>
      </View>

      <ScrollView className="flex-1 px-5 pt-4">
        <View className="flex-row justify-between items-center mb-6">
          <Text className="text-text font-semibold text-lg">AI Ranked Candidates</Text>
          <TouchableOpacity>
            <Text className="text-primaryLight font-medium">Filter</Text>
          </TouchableOpacity>
        </View>

        {/* Candidate Card 1 */}
        <View className="bg-surface rounded-xl p-5 mb-4 border border-border">
          <View className="flex-row justify-between items-start mb-4">
            <View className="flex-row items-center">
              <View className="w-12 h-12 rounded-full bg-surfaceBright items-center justify-center border border-border mr-3">
                <Text className="text-text font-bold text-lg">SJ</Text>
              </View>
              <View>
                <Text className="text-text font-bold text-base">Sarah Jenkins</Text>
                <Text className="text-textMuted text-sm">Ex-Google • 5 YOE</Text>
              </View>
            </View>
            <View className="bg-success/10 px-3 py-2 rounded-full border border-success/30 items-center justify-center shadow-lg shadow-success/20">
              <Text className="text-success font-bold text-lg">98</Text>
              <Text className="text-success text-[10px] uppercase font-bold tracking-widest mt-0.5">Match IQ</Text>
            </View>
          </View>
          
          <View className="bg-surfaceBright/50 p-3 rounded-lg border border-border mb-4">
            <Text className="text-textMuted text-sm leading-5">
              <Text className="text-text font-semibold">AI Summary: </Text>
              Exceptional React performance. Assessment scores perfectly align with the role. Only missing GraphQL experience but strong in REST APIs.
            </Text>
          </View>

          <View className="flex-row gap-3">
            <TouchableOpacity className="flex-1 py-3 rounded-lg bg-primary items-center">
              <Text className="text-white font-bold">Shortlist</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 py-3 rounded-lg bg-surfaceBright border border-border items-center">
              <Text className="text-text font-bold">Deep Dive</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Candidate Card 2 */}
        <View className="bg-surface rounded-xl p-5 mb-24 border border-border">
          <View className="flex-row justify-between items-start mb-4">
            <View className="flex-row items-center">
              <View className="w-12 h-12 rounded-full bg-surfaceBright items-center justify-center border border-border mr-3">
                <Text className="text-text font-bold text-lg">MK</Text>
              </View>
              <View>
                <Text className="text-text font-bold text-base">Michael Kim</Text>
                <Text className="text-textMuted text-sm">Startup Founder • 8 YOE</Text>
              </View>
            </View>
            <View className="bg-success/10 px-3 py-2 rounded-full border border-success/30 items-center justify-center">
              <Text className="text-success font-bold text-lg">94</Text>
              <Text className="text-success text-[10px] uppercase font-bold tracking-widest mt-0.5">Match IQ</Text>
            </View>
          </View>
          
          <View className="bg-surfaceBright/50 p-3 rounded-lg border border-border mb-4">
            <Text className="text-textMuted text-sm leading-5">
              <Text className="text-text font-semibold">AI Summary: </Text>
              Strong leadership and architectural skills. Assessment integrity flagged a minor issue, review recommended.
            </Text>
          </View>

          <View className="flex-row gap-3">
            <TouchableOpacity className="flex-1 py-3 rounded-lg bg-primary items-center">
              <Text className="text-white font-bold">Shortlist</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 py-3 rounded-lg bg-surfaceBright border border-border items-center">
              <Text className="text-text font-bold">Deep Dive</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
