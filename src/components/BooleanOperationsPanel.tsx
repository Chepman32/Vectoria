import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {useTheme} from '@/theme/ThemeProvider';
import {BooleanOperation} from '@/types';
import {Button} from './Button';

interface BooleanOperationsPanelProps {
  onOperation: (operation: BooleanOperation) => void;
  disabled?: boolean;
}

export const BooleanOperationsPanel: React.FC<BooleanOperationsPanelProps> = ({
  onOperation,
  disabled = false,
}) => {
  const {colors, spacing, typography} = useTheme();

  const operations = [
    {
      type: BooleanOperation.Union,
      label: 'Union',
      icon: '⊕',
      description: 'Combine shapes into one',
    },
    {
      type: BooleanOperation.Subtract,
      label: 'Subtract',
      icon: '⊖',
      description: 'Remove top shape from bottom',
    },
    {
      type: BooleanOperation.Intersect,
      label: 'Intersect',
      icon: '⊗',
      description: 'Keep only overlapping area',
    },
    {
      type: BooleanOperation.Exclude,
      label: 'Exclude',
      icon: '⊘',
      description: 'Remove overlapping area',
    },
  ];

  return (
    <View style={[styles.container, {padding: spacing.lg}]}>
      <Text
        style={{
          fontSize: typography.fontSize.lg,
          fontWeight: typography.fontWeight.semibold,
          color: colors.text.primary,
          marginBottom: spacing.md,
        }}
      >
        Boolean Operations
      </Text>

      <Text
        style={{
          fontSize: typography.fontSize.sm,
          color: colors.text.secondary,
          marginBottom: spacing.lg,
        }}
      >
        Select two or more paths to combine them
      </Text>

      <View style={{gap: spacing.md}}>
        {operations.map((op) => (
          <View
            key={op.type}
            style={[
              styles.operationCard,
              {
                backgroundColor: colors.background.primary,
                borderRadius: 12,
                padding: spacing.md,
                borderWidth: 1,
                borderColor: colors.border.light,
              },
            ]}
          >
            <View style={styles.operationHeader}>
              <Text style={{fontSize: 32, marginRight: spacing.md}}>{op.icon}</Text>
              <View style={{flex: 1}}>
                <Text
                  style={{
                    fontSize: typography.fontSize.base,
                    fontWeight: typography.fontWeight.semibold,
                    color: colors.text.primary,
                    marginBottom: 4,
                  }}
                >
                  {op.label}
                </Text>
                <Text
                  style={{
                    fontSize: typography.fontSize.sm,
                    color: colors.text.secondary,
                  }}
                >
                  {op.description}
                </Text>
              </View>
            </View>

            <Button
              title={`Apply ${op.label}`}
              onPress={() => onOperation(op.type)}
              disabled={disabled}
              variant="primary"
              fullWidth
              style={{marginTop: spacing.md}}
            />
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  operationCard: {},
  operationHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
});
