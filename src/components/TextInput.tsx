import React from 'react';
import {TextInput as RNTextInput, StyleSheet, View, Text, TextInputProps} from 'react-native';
import {useTheme} from '@/theme/ThemeProvider';

interface CustomTextInputProps extends TextInputProps {
  label?: string;
  error?: string;
}

export const TextInput: React.FC<CustomTextInputProps> = ({
  label,
  error,
  style,
  ...props
}) => {
  const {colors, spacing, typography, borderRadius} = useTheme();

  return (
    <View style={styles.container}>
      {label && (
        <Text
          style={[
            styles.label,
            {
              color: colors.text.primary,
              fontSize: typography.fontSize.sm,
              fontWeight: typography.fontWeight.medium,
              marginBottom: spacing.xs,
            },
          ]}
        >
          {label}
        </Text>
      )}
      <RNTextInput
        style={[
          styles.input,
          {
            borderColor: error ? colors.error.DEFAULT : colors.border.DEFAULT,
            backgroundColor: colors.background.primary,
            color: colors.text.primary,
            fontSize: typography.fontSize.base,
            paddingHorizontal: spacing.md,
            paddingVertical: spacing.sm,
            borderRadius: borderRadius.md,
          },
          style,
        ]}
        placeholderTextColor={colors.text.tertiary}
        {...props}
      />
      {error && (
        <Text
          style={[
            styles.error,
            {
              color: colors.error.DEFAULT,
              fontSize: typography.fontSize.xs,
              marginTop: spacing.xs,
            },
          ]}
        >
          {error}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {},
  input: {
    borderWidth: 1,
  },
  error: {},
});
