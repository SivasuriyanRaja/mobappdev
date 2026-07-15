import React, { useState, useEffect, useRef } from 'react';
import { View, Text, ScrollView, SafeAreaView, Alert, AppState, AppStateStatus } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { GlassCard } from '../components/ui/GlassCard';
import { AnimatedButton } from '../components/ui/AnimatedButton';
import { api } from '../services/api';

export default function AssessmentScreen() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const totalQuestions = 3; // Kept short for MVP demo
  
  const appState = useRef(AppState.currentState);
  const [violations, setViolations] = useState<{timestamp: string, event: string}[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState: AppStateStatus) => {
      if (
        appState.current.match(/active/) &&
        (nextAppState === 'inactive' || nextAppState === 'background')
      ) {
        // User left the app or lost focus (e.g. pulled down notification center, went home)
        setViolations(prev => [...prev, { timestamp: new Date().toISOString(), event: 'focus_loss' }]);
        Alert.alert(
          "Warning",
          "Integrity tracking detected focus loss. This has been logged. Do not leave the assessment screen."
        );
      }
      appState.current = nextAppState;
    });

    return () => {
      subscription.remove();
    };
  }, []);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Calculate simulated scores
    const simulatedScore = 85;
    // Base 100, minus 20 points per violation, min 0
    const integrityScore = Math.max(100 - (violations.length * 20), 0);
    
    try {
      await api.post('/assessment/submit', {
        score: simulatedScore,
        integrityScore,
        integrityLogs: violations,
        answers: {} // Blank for MVP
      });
      
      Alert.alert("Assessment Complete", "Your code and answers have been submitted to the AI for grading.", [
        { text: "OK", onPress: () => router.replace('/(tabs)/applications') }
      ]);
    } catch (error) {
      Alert.alert("Error", "Failed to submit assessment. Please try again.");
      setIsSubmitting(false);
    }
  };

  const handleNext = () => {
    if (currentQuestion < totalQuestions) {
      setCurrentQuestion(curr => curr + 1);
    } else {
      handleSubmit();
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-midnight">
      <View className={`flex-row justify-between items-center px-6 py-4 border-b border-glass-border ${violations.length > 0 ? 'bg-brand-accent/20' : 'bg-midnight-light'}`}>
        <Text className="text-brand-accent font-bold">
          {violations.length > 0 ? `WARNING: ${violations.length} VIOLATION(S)` : 'INTEGRITY TRACKING ACTIVE'}
        </Text>
        <Text className="text-snow font-mono font-bold text-lg">29:45</Text>
      </View>

      <ScrollView className="flex-1 px-6 pt-6 pb-24">
        <View className="flex-row justify-between items-center mb-6">
          <Text className="text-snow-muted font-bold tracking-widest">QUESTION {currentQuestion} OF {totalQuestions}</Text>
          <Text className="text-snow-muted">React.js Core</Text>
        </View>

        <Animated.View key={currentQuestion} entering={FadeInRight.duration(400)}>
          <Text className="text-snow text-2xl font-bold mb-8 leading-tight">
            Which hook would you use to maintain a mutable reference to a DOM element without causing re-renders when updated?
          </Text>

          <View className="space-y-4 mb-10">
            {['useState', 'useMemo', 'useRef', 'useEffect'].map((option, index) => (
              <GlassCard key={index} className="p-5 active:bg-glass-border">
                <View className="flex-row items-center">
                  <View className="w-6 h-6 rounded-full border-2 border-snow-muted mr-4" />
                  <Text className="text-snow text-lg">{option}</Text>
                </View>
              </GlassCard>
            ))}
          </View>

          <View className="flex-row space-x-4">
            <AnimatedButton title="Flag for Review" variant="outline" className="flex-1" />
            <AnimatedButton 
              title={isSubmitting ? "Submitting..." : (currentQuestion === totalQuestions ? "Submit Test" : "Submit Answer")} 
              className="flex-1" 
              onPress={isSubmitting ? undefined : handleNext} 
            />
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}
