import React, {ReactNode} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {useTheme} from '@/theme/ThemeProvider';

interface PanelProps {
  title?: string;
  children: ReactNode;
}

export const Panel: React.FC<PanelProps> = ({title, children}) => {
  const {colors, spacing, typography, borderRadius, shadows} = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background.primary,
          borderRadius: borderRadius.lg,
          padding: spacing.lg,
          ...shadows.md,
        },
      ]}
    >
      {title && (
        <Text
          style={{
            fontSize: typography.fontSize.lg,
            fontWeight: typography.fontWeight.semibold,
            color: colors.text.primary,
            marginBottom: spacing.md,
          }}
        >
          {title}
        </Text>
      )}
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
});
