import React from 'react';
import {TouchableOpacity, StyleSheet, ViewStyle} from 'react-native';
import Animated from 'react-native-reanimated';
import {useTheme} from '@/theme/ThemeProvider';
import {usePressScaleSpring} from '@/hooks/useAnimations';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface IconButtonProps {
  icon: React.ReactNode;
  onPress: () => void;
  size?: 'small' | 'medium' | 'large';
  variant?: 'primary' | 'secondary' | 'ghost';
  disabled?: boolean;
  accessibilityLabel: string;
  style?: ViewStyle;
}

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  onPress,
  size = 'medium',
  variant = 'ghost',
  disabled = false,
  accessibilityLabel,
  style,
}) => {
  const {colors, spacing, borderRadius, shadows} = useTheme();
  const {onPressIn, onPressOut, animatedStyle} = usePressScaleSpring();

  const getButtonSize = () => {
    switch (size) {
      case 'small':
        return spacing['2xl'];
      case 'large':
        return spacing['4xl'];
      default:
        return spacing['3xl'];
    }
  };

  const getButtonStyle = (): ViewStyle => {
    const buttonSize = getButtonSize();
    const baseStyle: ViewStyle = {
      width: buttonSize,
      height: buttonSize,
      borderRadius: borderRadius.md,
      alignItems: 'center',
      justifyContent: 'center',
    };

    switch (variant) {
      case 'primary':
        return {
          ...baseStyle,
          backgroundColor: colors.primary[600],
          ...shadows.sm,
        };
      case 'secondary':
        return {
          ...baseStyle,
          backgroundColor: colors.gray[200],
        };
      case 'ghost':
        return {
          ...baseStyle,
          backgroundColor: 'transparent',
        };
    }
  };

  return (
    <AnimatedTouchable
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      disabled={disabled}
      style={[
        getButtonStyle(),
        disabled && styles.disabled,
        animatedStyle,
        style,
      ]}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{disabled}}
    >
      {icon}
    </AnimatedTouchable>
  );
};

const styles = StyleSheet.create({
  disabled: {
    opacity: 0.5,
  },
});
