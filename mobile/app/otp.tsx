import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { AnimatedButton } from '../components/ui/AnimatedButton';

export default function OTPScreen() {
  const router = useRouter();
  const { email } = useLocalSearchParams<{ email: string }>();
  
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const inputs = useRef<TextInput[]>([]);

  const handleChangeText = (text: string, index: number) => {
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    if (text !== '' && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && index > 0 && code[index] === '') {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.replace('/(tabs)');
    }, 1500);
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1 bg-midnight">
        <View className="flex-1 px-6 pt-24 pb-12">
          <Animated.View entering={FadeInUp.duration(600)}>
            <View className="mb-10">
              <Text className="text-snow text-3xl font-bold mb-2">Verify Email</Text>
              <Text className="text-snow-muted text-base">We sent a 6-digit code to {email || 'your email'}</Text>
            </View>

            <View className="flex-row justify-between mb-10">
              {code.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={(ref) => {
                    if (ref) inputs.current[index] = ref;
                  }}
                  className={`w-12 h-14 rounded-xl text-center text-2xl font-bold text-snow bg-midnight-light border ${digit ? 'border-brand-primary' : 'border-glass-border'}`}
                  keyboardType="number-pad"
                  maxLength={1}
                  value={digit}
                  onChangeText={(text) => handleChangeText(text, index)}
                  onKeyPress={(e) => handleKeyPress(e, index)}
                />
              ))}
            </View>

            <AnimatedButton 
              title="Verify & Continue" 
              onPress={handleVerify} 
              isLoading={isLoading}
              disabled={code.includes('')}
            />

            <View className="mt-8 items-center">
              <Text className="text-snow-muted">Didn't receive the code?</Text>
              <Text className="text-brand-primary font-bold mt-2">Resend Code</Text>
            </View>
          </Animated.View>
        </View>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}
