import React, {useState} from 'react';
import {View, Text, StyleSheet, FlatList, TouchableOpacity} from 'react-native';
import {GestureDetector, Gesture} from 'react-native-gesture-handler';
import Animated, {useSharedValue, useAnimatedStyle, withSpring, runOnJS} from 'react-native-reanimated';
import {useTheme} from '@/theme/ThemeProvider';
import {Layer, UUID} from '@/types';
import {IconButton} from './IconButton';

interface LayerPanelProps {
  layers: Layer[];
  selectedLayerIds: UUID[];
  onLayerSelect: (layerId: UUID) => void;
  onLayerReorder: (fromIndex: number, toIndex: number) => void;
  onLayerVisibilityToggle: (layerId: UUID) => void;
  onLayerLockToggle: (layerId: UUID) => void;
  onLayerDelete: (layerId: UUID) => void;
  onLayerDuplicate: (layerId: UUID) => void;
}

export const LayerPanel: React.FC<LayerPanelProps> = ({
  layers,
  selectedLayerIds,
  onLayerSelect,
  onLayerReorder,
  onLayerVisibilityToggle,
  onLayerLockToggle,
  onLayerDelete,
  onLayerDuplicate,
}) => {
  const {colors, spacing, typography, borderRadius} = useTheme();
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const renderLayer = ({item, index}: {item: Layer; index: number}) => {
    const isSelected = selectedLayerIds.includes(item.id);
    const translateY = useSharedValue(0);
    const isDragging = useSharedValue(false);

    const panGesture = Gesture.Pan()
      .onStart(() => {
        isDragging.value = true;
        runOnJS(setDraggedIndex)(index);
      })
      .onUpdate((e) => {
        translateY.value = e.translationY;
      })
      .onEnd((e) => {
        isDragging.value = false;
        const itemHeight = 72;
        const newIndex = Math.round(index + e.translationY / itemHeight);
        const clampedIndex = Math.max(0, Math.min(layers.length - 1, newIndex));

        if (clampedIndex !== index) {
          runOnJS(onLayerReorder)(index, clampedIndex);
        }

        translateY.value = withSpring(0);
        runOnJS(setDraggedIndex)(null);
      });

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{translateY: translateY.value}],
      opacity: isDragging.value ? 0.7 : 1,
      zIndex: isDragging.value ? 1000 : 1,
    }));

    return (
      <GestureDetector gesture={panGesture}>
        <Animated.View
          style={[
            styles.layerItem,
            {
              backgroundColor: isSelected ? colors.primary[100] : colors.background.primary,
              borderRadius: borderRadius.md,
              padding: spacing.md,
              borderWidth: isSelected ? 2 : 1,
              borderColor: isSelected ? colors.primary[600] : colors.border.light,
              marginBottom: spacing.sm,
            },
            animatedStyle,
          ]}
        >
          <TouchableOpacity
            style={styles.layerContent}
            onPress={() => onLayerSelect(item.id)}
            activeOpacity={0.7}
          >
            <View style={styles.layerInfo}>
              <View style={styles.layerIcon}>
                <Text style={{fontSize: typography.fontSize.lg}}>
                  {getLayerIcon(item.type)}
                </Text>
              </View>

              <View style={styles.layerDetails}>
                <Text
                  style={{
                    color: colors.text.primary,
                    fontSize: typography.fontSize.base,
                    fontWeight: typography.fontWeight.medium,
                  }}
                  numberOfLines={1}
                >
                  {item.name}
                </Text>
                <Text
                  style={{
                    color: colors.text.secondary,
                    fontSize: typography.fontSize.xs,
                    marginTop: 2,
                  }}
                >
                  {item.type} • {Math.round(item.opacity * 100)}%
                </Text>
              </View>
            </View>

            <View style={styles.layerActions}>
              <IconButton
                icon={<Text>{item.visible ? '👁' : '👁‍🗨'}</Text>}
                onPress={() => onLayerVisibilityToggle(item.id)}
                accessibilityLabel="Toggle visibility"
                size="small"
              />
              <IconButton
                icon={<Text>{item.locked ? '🔒' : '🔓'}</Text>}
                onPress={() => onLayerLockToggle(item.id)}
                accessibilityLabel="Toggle lock"
                size="small"
              />
            </View>
          </TouchableOpacity>

          {isSelected && (
            <View style={[styles.selectedActions, {marginTop: spacing.sm}]}>
              <IconButton
                icon={<Text>📋</Text>}
                onPress={() => onLayerDuplicate(item.id)}
                accessibilityLabel="Duplicate layer"
                size="small"
              />
              <IconButton
                icon={<Text>🗑</Text>}
                onPress={() => onLayerDelete(item.id)}
                accessibilityLabel="Delete layer"
                size="small"
              />
            </View>
          )}
        </Animated.View>
      </GestureDetector>
    );
  };

  return (
    <View style={[styles.container, {backgroundColor: colors.background.secondary}]}>
      <View style={[styles.header, {padding: spacing.md}]}>
        <Text
          style={{
            fontSize: typography.fontSize.lg,
            fontWeight: typography.fontWeight.semibold,
            color: colors.text.primary,
          }}
        >
          Layers
        </Text>
        <Text
          style={{
            fontSize: typography.fontSize.sm,
            color: colors.text.secondary,
          }}
        >
          {layers.length} layer{layers.length !== 1 ? 's' : ''}
        </Text>
      </View>

      <FlatList
        data={[...layers].reverse()} // Reverse to show top layers first
        keyExtractor={(item) => item.id}
        renderItem={renderLayer}
        contentContainerStyle={{padding: spacing.md}}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

function getLayerIcon(type: string): string {
  switch (type) {
    case 'shape':
      return '◻';
    case 'path':
      return '✏';
    case 'text':
      return 'T';
    case 'image':
      return '🖼';
    case 'group':
      return '📁';
    default:
      return '◻';
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  layerItem: {},
  layerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  layerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  layerIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  layerDetails: {
    flex: 1,
  },
  layerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  selectedActions: {
    flexDirection: 'row',
    gap: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
});
