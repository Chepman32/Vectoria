import React, {ReactNode} from 'react';
import {View, StyleSheet, ViewStyle} from 'react-native';
import {useTheme} from '@/theme/ThemeProvider';

interface CardProps {
  children: ReactNode;
  variant?: 'elevated' | 'outlined' | 'filled';
  padding?: keyof typeof import('@/theme/tokens').spacing;
  style?: ViewStyle;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'elevated',
  padding = 'lg',
  style,
}) => {
  const {colors, spacing, borderRadius, shadows} = useTheme();

  const getCardStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      borderRadius: borderRadius.lg,
      padding: spacing[padding],
    };

    switch (variant) {
      case 'elevated':
        return {
          ...baseStyle,
          backgroundColor: colors.background.primary,
          ...shadows.md,
        };
      case 'outlined':
        return {
          ...baseStyle,
          backgroundColor: colors.background.primary,
          borderWidth: 1,
          borderColor: colors.border.light,
        };
      case 'filled':
        return {
          ...baseStyle,
          backgroundColor: colors.background.secondary,
        };
    }
  };

  return <View style={[getCardStyle(), style]}>{children}</View>;
};
