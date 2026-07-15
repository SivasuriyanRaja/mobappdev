import React from 'react';
import { Text, Pressable, PressableProps, ActivityIndicator } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

interface AnimatedButtonProps extends PressableProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline';
  isLoading?: boolean;
  className?: string;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const AnimatedButton = ({ 
  title, 
  variant = 'primary', 
  isLoading = false,
  className = '',
  onPress,
  ...props 
}: AnimatedButtonProps) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const handlePressIn = () => {
    scale.value = withSpring(0.95);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'secondary':
        return 'bg-midnight-light border border-glass-border';
      case 'outline':
        return 'bg-transparent border border-brand-primary';
      default:
        return 'bg-brand-primary';
    }
  };

  return (
    <AnimatedPressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={onPress}
      disabled={isLoading}
      style={animatedStyle}
      className={`rounded-2xl py-4 items-center justify-center flex-row ${getVariantStyles()} ${className}`}
      {...props}
    >
      {isLoading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <Text className="text-snow font-semibold text-lg">{title}</Text>
      )}
    </AnimatedPressable>
  );
};
