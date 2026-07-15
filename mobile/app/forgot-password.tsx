import React, { useState } from 'react';
import { View, Text, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { GlassInput } from '../components/ui/GlassInput';
import { AnimatedButton } from '../components/ui/AnimatedButton';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleReset = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSent(true);
    }, 1500);
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1 bg-midnight">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <View className="flex-1 px-6 pt-24 pb-12">
          
          <Animated.View entering={FadeInUp.duration(600)}>
            <View className="mb-10">
              <Text className="text-snow text-3xl font-bold mb-2">Reset Password</Text>
              <Text className="text-snow-muted text-base">
                {isSent ? "Check your email for recovery instructions." : "Enter your email to receive a reset link."}
              </Text>
            </View>

            {!isSent ? (
              <>
                <GlassInput 
                  label="Email Address"
                  placeholder="alex@example.com"
                  icon="✉️"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                />
                <AnimatedButton 
                  title="Send Reset Link" 
                  onPress={handleReset} 
                  isLoading={isLoading}
                  className="mt-6"
                />
              </>
            ) : (
              <AnimatedButton 
                title="Back to Login" 
                variant="outline"
                onPress={() => router.replace('/login')} 
                className="mt-6"
              />
            )}
            
          </Animated.View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
