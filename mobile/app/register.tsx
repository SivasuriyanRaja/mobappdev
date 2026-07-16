import React, { useState } from 'react';
import { View, Text, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { GlassInput } from '../components/ui/GlassInput';
import { AnimatedButton } from '../components/ui/AnimatedButton';

import { api } from '../services/api';
import { useAuthStore } from '../store/authStore';

export default function RegisterScreen() {
  const router = useRouter();
  const { role } = useLocalSearchParams<{ role: string }>();
  const setAuth = useAuthStore((state) => state.setAuth);
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleRegister = async () => {
    if (!name || !email || !password) {
      setErrorMsg('Please fill in all fields');
      return;
    }
    
    setIsLoading(true);
    setErrorMsg('');
    try {
      const response = await api.post('/auth/register', {
        name,
        email,
        password,
        role: role || 'JOB_SEEKER'
      });
      
      if (response.data.success) {
        setAuth(response.data.user, response.data.token);
        if (response.data.user.role === 'HR') {
          router.replace('/hr-dashboard');
        } else {
          router.replace('/(tabs)');
        }
      }
    } catch (error: any) {
      setErrorMsg(error.response?.data?.error || error.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  const getTitle = () => role === 'HR' ? 'Find Top Talent' : 'Land Your Dream Job';

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-midnight"
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <View className="flex-1 px-6 pt-20 pb-12 justify-center">
          
          <Animated.View entering={FadeInUp.duration(600)}>
            <View className="mb-6">
              <Text className="text-snow text-4xl font-bold mb-2">Create Account</Text>
              <Text className="text-snow-muted text-base">{getTitle()}</Text>
              {errorMsg ? <Text className="text-brand-accent mt-2 font-bold">{errorMsg}</Text> : null}
            </View>

            <GlassInput 
              label="Full Name"
              placeholder="Alex Doe"
              icon="👤"
              value={name}
              onChangeText={setName}
            />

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

            <AnimatedButton 
              title="Create Account" 
              onPress={handleRegister} 
              isLoading={isLoading}
              className="mt-6"
            />

            <View className="mt-8 flex-row justify-center">
              <Text className="text-snow-muted">By signing up, you agree to our </Text>
              <Text className="text-brand-primary font-bold">Terms</Text>
            </View>

            <View className="mt-12 flex-row justify-center">
              <Text className="text-snow-muted">Already have an account? </Text>
              <Text 
                className="text-brand-primary font-bold" 
                onPress={() => router.push('/login')}
              >
                Log in
              </Text>
            </View>

          </Animated.View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
