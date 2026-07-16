import React, { useState } from 'react';
import { View, Text, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { GlassInput } from '../components/ui/GlassInput';
import { AnimatedButton } from '../components/ui/AnimatedButton';

import { api } from '../services/api';
import { useAuthStore } from '../store/authStore';

export default function LoginScreen() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      setErrorMsg('Please enter email and password');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');
    try {
      const response = await api.post('/auth/login', { email, password });
      if (response.data.success) {
        setAuth(response.data.user, response.data.token);
        if (response.data.user.role === 'HR') {
          router.replace('/hr-dashboard');
        } else {
          router.replace('/(tabs)');
        }
      }
    } catch (error: any) {
      setErrorMsg(error.response?.data?.error || 'Invalid credentials');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-midnight"
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <View className="flex-1 px-6 pt-24 pb-12 justify-center">
          
          <Animated.View entering={FadeInUp.duration(600)}>
            <View className="mb-6">
              <Text className="text-snow text-4xl font-bold mb-2">Welcome Back</Text>
              <Text className="text-snow-muted text-base">Sign in to continue your journey</Text>
              {errorMsg ? <Text className="text-brand-accent mt-2 font-bold">{errorMsg}</Text> : null}
            </View>

            <GlassInput 
              label="Email Address"
              placeholder="alex@example.com"
              icon="✉️"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            <GlassInput 
              label="Password"
              placeholder="••••••••"
              icon="🔒"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            <View className="items-end mb-8 mt-2">
              <Text 
                className="text-brand-primary font-semibold"
                onPress={() => router.push('/forgot-password')}
              >
                Forgot Password?
              </Text>
            </View>

            <AnimatedButton 
              title="Sign In" 
              onPress={handleLogin} 
              isLoading={isLoading}
            />

            <View className="mt-8 flex-row justify-center items-center">
              <View className="flex-1 h-[1px] bg-glass-border" />
              <Text className="text-snow-muted mx-4">OR</Text>
              <View className="flex-1 h-[1px] bg-glass-border" />
            </View>

            <View className="flex-row justify-center mt-8 space-x-4">
              <AnimatedButton variant="secondary" title="G" className="w-16 h-16 rounded-full" />
              <AnimatedButton variant="secondary" title="" className="w-16 h-16 rounded-full" />
            </View>

            <View className="mt-12 flex-row justify-center">
              <Text className="text-snow-muted">Don't have an account? </Text>
              <Text 
                className="text-brand-primary font-bold" 
                onPress={() => router.push('/role-selection')}
              >
                Sign up
              </Text>
            </View>

          </Animated.View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
