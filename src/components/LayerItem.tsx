import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {useTheme} from '@/theme/ThemeProvider';
import {Layer} from '@/types';

interface LayerItemProps {
  layer: Layer;
  isSelected: boolean;
  onPress: () => void;
  onToggleVisibility: () => void;
}

export const LayerItem: React.FC<LayerItemProps> = ({
  layer,
  isSelected,
  onPress,
  onToggleVisibility,
}) => {
  const {colors, spacing, typography, borderRadius} = useTheme();

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.container,
        {
          backgroundColor: isSelected ? colors.primary[100] : colors.background.primary,
          borderRadius: borderRadius.md,
          padding: spacing.md,
          borderWidth: isSelected ? 2 : 1,
          borderColor: isSelected ? colors.primary[600] : colors.border.light,
          marginBottom: spacing.sm,
        },
      ]}
    >
      <View style={styles.content}>
        <Text
          style={{
            color: colors.text.primary,
            fontSize: typography.fontSize.base,
            fontWeight: typography.fontWeight.medium,
            flex: 1,
          }}
        >
          {layer.name}
        </Text>

        <TouchableOpacity
          onPress={onToggleVisibility}
          style={{padding: spacing.xs}}
        >
          <Text style={{fontSize: typography.fontSize.lg}}>
            {layer.visible ? '👁' : '👁‍🗨'}
          </Text>
        </TouchableOpacity>

        {layer.locked && (
          <Text style={{fontSize: typography.fontSize.base, marginLeft: spacing.xs}}>
            🔒
          </Text>
        )}
      </View>

      <Text
        style={{
          color: colors.text.secondary,
          fontSize: typography.fontSize.xs,
          marginTop: spacing.xs,
        }}
      >
        {layer.type}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {},
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
