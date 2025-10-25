import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {useTheme} from '@/theme/ThemeProvider';
import {IconButton} from './IconButton';

interface AlignmentToolbarProps {
  onAlignLeft: () => void;
  onAlignCenter: () => void;
  onAlignRight: () => void;
  onAlignTop: () => void;
  onAlignMiddle: () => void;
  onAlignBottom: () => void;
  onDistributeHorizontal: () => void;
  onDistributeVertical: () => void;
  disabled?: boolean;
}

export const AlignmentToolbar: React.FC<AlignmentToolbarProps> = ({
  onAlignLeft,
  onAlignCenter,
  onAlignRight,
  onAlignTop,
  onAlignMiddle,
  onAlignBottom,
  onDistributeHorizontal,
  onDistributeVertical,
  disabled = false,
}) => {
  const {colors, spacing, typography} = useTheme();

  return (
    <View style={[styles.container, {backgroundColor: colors.background.primary, padding: spacing.sm}]}>
      <View style={styles.section}>
        <Text style={{color: colors.text.secondary, fontSize: typography.fontSize.xs}}>Align</Text>
        <View style={styles.buttonGroup}>
          <IconButton
            icon={<Text>⬅</Text>}
            onPress={onAlignLeft}
            disabled={disabled}
            accessibilityLabel="Align left"
            size="small"
          />
          <IconButton
            icon={<Text>⬌</Text>}
            onPress={onAlignCenter}
            disabled={disabled}
            accessibilityLabel="Align center"
            size="small"
          />
          <IconButton
            icon={<Text>➡</Text>}
            onPress={onAlignRight}
            disabled={disabled}
            accessibilityLabel="Align right"
            size="small"
          />
          <IconButton
            icon={<Text>⬆</Text>}
            onPress={onAlignTop}
            disabled={disabled}
            accessibilityLabel="Align top"
            size="small"
          />
          <IconButton
            icon={<Text>↕</Text>}
            onPress={onAlignMiddle}
            disabled={disabled}
            accessibilityLabel="Align middle"
            size="small"
          />
          <IconButton
            icon={<Text>⬇</Text>}
            onPress={onAlignBottom}
            disabled={disabled}
            accessibilityLabel="Align bottom"
            size="small"
          />
        </View>
      </View>

      <View style={[styles.divider, {backgroundColor: colors.border.light}]} />

      <View style={styles.section}>
        <Text style={{color: colors.text.secondary, fontSize: typography.fontSize.xs}}>
          Distribute
        </Text>
        <View style={styles.buttonGroup}>
          <IconButton
            icon={<Text>↔</Text>}
            onPress={onDistributeHorizontal}
            disabled={disabled}
            accessibilityLabel="Distribute horizontally"
            size="small"
          />
          <IconButton
            icon={<Text>↕</Text>}
            onPress={onDistributeVertical}
            disabled={disabled}
            accessibilityLabel="Distribute vertically"
            size="small"
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  section: {
    gap: 4,
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 4,
  },
  divider: {
    width: 1,
    height: 40,
  },
});
