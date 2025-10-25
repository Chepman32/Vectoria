import React, {useState} from 'react';
import {View, StyleSheet, Dimensions, Text} from 'react-native';
import {GestureDetector, Gesture} from 'react-native-gesture-handler';
import Animated, {useSharedValue, useAnimatedStyle, withSpring} from 'react-native-reanimated';
import {Canvas} from '@shopify/react-native-skia';
import {useTheme} from '@/theme/ThemeProvider';
import {useCanvasStore} from '@/stores/canvasStore';
import {useDocumentStore} from '@/stores/documentStore';
import {Tool} from '@/types';
import {ToolButton} from '@/components/ToolButton';

const {width, height} = Dimensions.get('window');

export const CanvasScreen = () => {
  const {colors, spacing} = useTheme();
  const {zoom, setZoom, panX, panY, setPan, activeTool, setActiveTool} = useCanvasStore();
  const {getCurrentArtboard} = useDocumentStore();

  const scale = useSharedValue(zoom);
  const translationX = useSharedValue(panX);
  const translationY = useSharedValue(panY);

  const pinchGesture = Gesture.Pinch()
    .onUpdate((e) => {
      scale.value = Math.max(0.5, Math.min(5, e.scale * zoom));
    })
    .onEnd(() => {
      setZoom(scale.value);
    });

  const panGesture = Gesture.Pan()
    .onUpdate((e) => {
      translationX.value = panX + e.translationX;
      translationY.value = panY + e.translationY;
    })
    .onEnd(() => {
      setPan(translationX.value, translationY.value);
    });

  const composedGesture = Gesture.Simultaneous(pinchGesture, panGesture);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {translateX: translationX.value},
      {translateY: translationY.value},
      {scale: scale.value},
    ],
  }));

  const currentArtboard = getCurrentArtboard();

  return (
    <View style={[styles.container, {backgroundColor: colors.canvas.background}]}>
      {/* Toolbar */}
      <View style={[styles.toolbar, {backgroundColor: colors.background.primary, padding: spacing.md}]}>
        <ToolButton
          icon={<Text>↖</Text>}
          label="Select"
          isActive={activeTool === Tool.Select}
          onPress={() => setActiveTool(Tool.Select)}
        />
        <ToolButton
          icon={<Text>✏</Text>}
          label="Pen"
          isActive={activeTool === Tool.Pen}
          onPress={() => setActiveTool(Tool.Pen)}
        />
        <ToolButton
          icon={<Text>◼</Text>}
          label="Shape"
          isActive={activeTool === Tool.Shape}
          onPress={() => setActiveTool(Tool.Shape)}
        />
        <ToolButton
          icon={<Text>T</Text>}
          label="Text"
          isActive={activeTool === Tool.Text}
          onPress={() => setActiveTool(Tool.Text)}
        />
      </View>

      {/* Canvas */}
      <GestureDetector gesture={composedGesture}>
        <Animated.View style={[styles.canvasContainer, animatedStyle]}>
          <Canvas style={styles.canvas}>
            {/* Render artboard and layers here */}
          </Canvas>
        </Animated.View>
      </GestureDetector>

      {/* Properties Panel */}
      <View style={[styles.propertiesPanel, {backgroundColor: colors.background.primary, padding: spacing.md}]}>
        <Text style={{color: colors.text.secondary}}>
          Zoom: {(scale.value * 100).toFixed(0)}%
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  toolbar: {
    flexDirection: 'row',
    gap: 8,
  },
  canvasContainer: {
    flex: 1,
  },
  canvas: {
    width,
    height: height - 120,
  },
  propertiesPanel: {
    height: 60,
  },
});
