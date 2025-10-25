import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Slider as RNSlider} from '@react-native-community/slider';
import {useTheme} from '@/theme/ThemeProvider';

interface SliderProps {
  label?: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onValueChange: (value: number) => void;
  showValue?: boolean;
}

export const Slider: React.FC<SliderProps> = ({
  label,
  value,
  min,
  max,
  step = 1,
  onValueChange,
  showValue = true,
}) => {
  const {colors, spacing, typography} = useTheme();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {label && (
          <Text
            style={{
              color: colors.text.primary,
              fontSize: typography.fontSize.sm,
              fontWeight: typography.fontWeight.medium,
            }}
          >
            {label}
          </Text>
        )}
        {showValue && (
          <Text
            style={{
              color: colors.text.secondary,
              fontSize: typography.fontSize.sm,
            }}
          >
            {value.toFixed(step < 1 ? 2 : 0)}
          </Text>
        )}
      </View>
      <RNSlider
        value={value}
        minimumValue={min}
        maximumValue={max}
        step={step}
        onValueChange={onValueChange}
        minimumTrackTintColor={colors.primary[600]}
        maximumTrackTintColor={colors.gray[300]}
        thumbTintColor={colors.primary[600]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
});
