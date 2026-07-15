import React from 'react';
import { View, TextInput, TextInputProps, Text } from 'react-native';
import { GlassCard } from './GlassCard';

interface GlassInputProps extends TextInputProps {
  label?: string;
  error?: string;
  icon?: string;
}

export const GlassInput = ({ label, error, icon, className = '', ...props }: GlassInputProps) => {
  return (
    <View className={`mb-4 ${className}`}>
      {label && <Text className="text-snow-muted text-sm font-semibold mb-2 ml-1">{label}</Text>}
      
      <View className="relative justify-center">
        {icon && (
          <Text className="absolute left-4 z-10 text-xl">{icon}</Text>
        )}
        <TextInput
          className={`h-14 bg-midnight-light border ${error ? 'border-brand-accent' : 'border-glass-border'} rounded-2xl text-snow px-4 ${icon ? 'pl-12' : ''}`}
          placeholderTextColor="#8A8A93"
          {...props}
        />
      </View>

      {error && (
        <Text className="text-brand-accent text-xs mt-1 ml-1">{error}</Text>
      )}
    </View>
  );
};
