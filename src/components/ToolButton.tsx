import React from 'react';
import {TouchableOpacity, Text, StyleSheet, ViewStyle} from 'react-native';
import Animated from 'react-native-reanimated';
import {useTheme} from '@/theme/ThemeProvider';
import {usePressScaleSpring} from '@/hooks/useAnimations';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface ToolButtonProps {
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onPress: () => void;
  style?: ViewStyle;
}

export const ToolButton: React.FC<ToolButtonProps> = ({
  icon,
  label,
  isActive,
  onPress,
  style,
}) => {
  const {colors, spacing, typography, borderRadius} = useTheme();
  const {onPressIn, onPressOut, animatedStyle} = usePressScaleSpring();

  return (
    <AnimatedTouchable
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      style={[
        styles.container,
        {
          backgroundColor: isActive ? colors.primary[100] : colors.background.secondary,
          borderRadius: borderRadius.md,
          padding: spacing.md,
          borderWidth: isActive ? 2 : 1,
          borderColor: isActive ? colors.primary[600] : colors.border.light,
        },
        animatedStyle,
        style,
      ]}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{selected: isActive}}
    >
      {icon}
      <Text
        style={[
          styles.label,
          {
            color: isActive ? colors.primary[700] : colors.text.secondary,
            fontSize: typography.fontSize.xs,
            fontWeight: typography.fontWeight.medium,
            marginTop: spacing.xs,
          },
        ]}
      >
        {label}
      </Text>
    </AnimatedTouchable>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 64,
  },
  label: {
    textAlign: 'center',
  },
});
