import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TestIntegrity() {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="px-5 pt-4 pb-2 border-b border-border bg-surface/50">
        <Text className="text-text font-bold text-2xl mb-1">Integrity Center</Text>
        <Text className="text-textMuted text-sm">Monitoring 142 Active Assessments</Text>
      </View>

      <ScrollView className="flex-1 px-5 pt-4">
        {/* Active Alerts */}
        <View className="flex-row justify-between items-center mb-4 mt-2">
          <Text className="text-text font-semibold text-lg flex-row items-center">
            <View className="w-2 h-2 rounded-full bg-error mr-2 animate-pulse" />
            Active Alerts
          </Text>
        </View>

        {/* Alert Card 1 */}
        <View className="bg-surface rounded-xl p-4 mb-4 border border-error/50">
          <View className="flex-row justify-between items-start mb-3">
            <View>
              <Text className="text-text font-bold text-base">David Chen</Text>
              <Text className="text-textMuted text-sm">Frontend Developer Assessment</Text>
            </View>
            <View className="bg-error/20 px-2 py-1 rounded border border-error/30">
              <Text className="text-error font-bold text-xs">High Risk</Text>
            </View>
          </View>
          
          <View className="bg-surfaceBright p-3 rounded-lg mb-3">
            <Text className="text-text font-medium text-sm mb-1">• Multiple Focus Losses (6 times)</Text>
            <Text className="text-text font-medium text-sm mb-1">• App Backgrounded for 45s</Text>
            <Text className="text-text font-medium text-sm">• Network Interrupted</Text>
          </View>

          <View className="flex-row gap-3">
            <TouchableOpacity className="flex-1 py-2.5 rounded-lg bg-surfaceBright border border-border items-center">
              <Text className="text-text font-bold">Review Logs</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 py-2.5 rounded-lg bg-error/20 border border-error/50 items-center">
              <Text className="text-error font-bold">Invalidate</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Valid Assessments */}
        <Text className="text-text font-semibold text-lg mb-4 mt-4">Completed Clean</Text>

        <View className="bg-surface rounded-xl p-4 mb-24 border border-border">
          <View className="flex-row justify-between items-center mb-2">
            <View>
              <Text className="text-text font-bold text-base">Emma Wilson</Text>
              <Text className="text-textMuted text-sm">Product Manager Assessment</Text>
            </View>
            <View className="w-8 h-8 rounded-full bg-success/20 items-center justify-center border border-success/30">
              <Text className="text-success text-xs font-bold">✓</Text>
            </View>
          </View>
          <Text className="text-textMuted text-sm">100% Integrity Score • Completed in 45m</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
