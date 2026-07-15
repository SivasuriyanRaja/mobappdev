import React from 'react';
import { View, ViewProps, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';

interface GlassCardProps extends ViewProps {
  children: React.ReactNode;
  intensity?: number;
  className?: string;
}

export const GlassCard = ({ children, intensity = 20, className = '', ...props }: GlassCardProps) => {
  return (
    <View className={`overflow-hidden rounded-3xl border border-glass-border bg-glass-light ${className}`} {...props}>
      <BlurView intensity={intensity} tint="dark" className="p-6">
        {children}
      </BlurView>
    </View>
  );
};
