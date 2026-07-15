import React, { useState } from 'react';
import { View, Text, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInRight, FadeOutLeft } from 'react-native-reanimated';
import { AnimatedButton } from '../components/ui/AnimatedButton';
import { GlassCard } from '../components/ui/GlassCard';

const { width } = Dimensions.get('window');

const slides = [
  {
    id: 1,
    title: "AI-Powered Matching",
    description: "Our proprietary AI analyzes your skills and instantly connects you with the perfect role.",
    icon: "🤖"
  },
  {
    id: 2,
    title: "Verified Assessments",
    description: "Prove your skills with real-time coding and logic tests with strict integrity tracking.",
    icon: "⚡"
  },
  {
    id: 3,
    title: "Democratized Hiring",
    description: "No bias. No black-hole ATS. Just pure skill-based hiring for top talent.",
    icon: "🌍"
  }
];

export default function OnboardingScreen() {
  const [step, setStep] = useState(0);
  const router = useRouter();

  const handleNext = () => {
    if (step < slides.length - 1) {
      setStep(step + 1);
    } else {
      router.replace('/role-selection');
    }
  };

  return (
    <View className="flex-1 bg-midnight px-6 pt-20 pb-12">
      <View className="flex-1 justify-center">
        <Animated.View 
          key={step} 
          entering={FadeInRight.duration(400)} 
          exiting={FadeOutLeft.duration(400)}
          className="items-center"
        >
          <View className="w-40 h-40 rounded-full bg-glass-light items-center justify-center border border-glass-border mb-12">
            <Text className="text-6xl">{slides[step].icon}</Text>
          </View>
          
          <GlassCard className="w-full items-center py-10 px-6">
            <Text className="text-snow text-2xl font-bold text-center mb-4">{slides[step].title}</Text>
            <Text className="text-snow-muted text-center text-base leading-relaxed">
              {slides[step].description}
            </Text>
          </GlassCard>
        </Animated.View>
      </View>

      <View className="flex-row justify-center space-x-2 mb-10">
        {slides.map((_, index) => (
          <View 
            key={index} 
            className={`h-2 rounded-full ${index === step ? 'w-8 bg-brand-primary' : 'w-2 bg-glass-border'}`} 
          />
        ))}
      </View>

      <AnimatedButton 
        title={step === slides.length - 1 ? "Get Started" : "Next"} 
        onPress={handleNext}
      />
    </View>
  );
}
