import React from 'react';
import {View, StyleSheet} from 'react-native';
import {Canvas, Circle, Line, vec} from '@shopify/react-native-skia';
import {GestureDetector, Gesture} from 'react-native-gesture-handler';
import {useSharedValue, runOnJS} from 'react-native-reanimated';
import {Transform, Point} from '@/types';

interface TransformControlsProps {
  bounds: {x: number; y: number; width: number; height: number};
  transform: Transform;
  onTransformChange: (transform: Partial<Transform>) => void;
  zoom: number;
}

export const TransformControls: React.FC<TransformControlsProps> = ({
  bounds,
  transform,
  onTransformChange,
  zoom,
}) => {
  const handleSize = 8 / zoom;

  // Calculate control points
  const topLeft = {x: bounds.x, y: bounds.y};
  const topRight = {x: bounds.x + bounds.width, y: bounds.y};
  const bottomLeft = {x: bounds.x, y: bounds.y + bounds.height};
  const bottomRight = {x: bounds.x + bounds.width, y: bounds.y + bounds.height};
  const center = {x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height / 2};

  // Rotation handle (above center)
  const rotationHandle = {x: center.x, y: bounds.y - 30 / zoom};

  const dragStart = useSharedValue({x: 0, y: 0});
  const initialTransform = useSharedValue<Transform>(transform);

  // Move gesture
  const moveGesture = Gesture.Pan()
    .onStart(() => {
      initialTransform.value = transform;
    })
    .onUpdate((e) => {
      runOnJS(onTransformChange)({
        x: initialTransform.value.x + e.translationX / zoom,
        y: initialTransform.value.y + e.translationY / zoom,
      });
    });

  // Scale gestures
  const createScaleGesture = (corner: 'tl' | 'tr' | 'bl' | 'br') => {
    return Gesture.Pan()
      .onStart(() => {
        initialTransform.value = transform;
      })
      .onUpdate((e) => {
        const dx = e.translationX / zoom;
        const dy = e.translationY / zoom;

        let newWidth = bounds.width;
        let newHeight = bounds.height;
        let newX = bounds.x;
        let newY = bounds.y;

        switch (corner) {
          case 'tl':
            newWidth = bounds.width - dx;
            newHeight = bounds.height - dy;
            newX = bounds.x + dx;
            newY = bounds.y + dy;
            break;
          case 'tr':
            newWidth = bounds.width + dx;
            newHeight = bounds.height - dy;
            newY = bounds.y + dy;
            break;
          case 'bl':
            newWidth = bounds.width - dx;
            newHeight = bounds.height + dy;
            newX = bounds.x + dx;
            break;
          case 'br':
            newWidth = bounds.width + dx;
            newHeight = bounds.height + dy;
            break;
        }

        const scaleX = newWidth / bounds.width;
        const scaleY = newHeight / bounds.height;

        runOnJS(onTransformChange)({
          scaleX: initialTransform.value.scaleX * scaleX,
          scaleY: initialTransform.value.scaleY * scaleY,
          x: newX,
          y: newY,
        });
      });
  };

  // Rotation gesture
  const rotationGesture = Gesture.Pan()
    .onStart(() => {
      initialTransform.value = transform;
    })
    .onUpdate((e) => {
      const dx = e.absoluteX - center.x;
      const dy = e.absoluteY - center.y;
      const angle = Math.atan2(dy, dx) * (180 / Math.PI);

      runOnJS(onTransformChange)({
        rotation: angle,
      });
    });

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      <Canvas style={StyleSheet.absoluteFill}>
        {/* Selection box */}
        <Line
          p1={vec(topLeft.x, topLeft.y)}
          p2={vec(topRight.x, topRight.y)}
          color="#4F46E5"
          strokeWidth={1 / zoom}
        />
        <Line
          p1={vec(topRight.x, topRight.y)}
          p2={vec(bottomRight.x, bottomRight.y)}
          color="#4F46E5"
          strokeWidth={1 / zoom}
        />
        <Line
          p1={vec(bottomRight.x, bottomRight.y)}
          p2={vec(bottomLeft.x, bottomLeft.y)}
          color="#4F46E5"
          strokeWidth={1 / zoom}
        />
        <Line
          p1={vec(bottomLeft.x, bottomLeft.y)}
          p2={vec(topLeft.x, topLeft.y)}
          color="#4F46E5"
          strokeWidth={1 / zoom}
        />

        {/* Rotation line */}
        <Line
          p1={vec(center.x, center.y)}
          p2={vec(rotationHandle.x, rotationHandle.y)}
          color="#4F46E5"
          strokeWidth={1 / zoom}
        />

        {/* Corner handles */}
        <Circle cx={topLeft.x} cy={topLeft.y} r={handleSize} color="#4F46E5" />
        <Circle cx={topRight.x} cy={topRight.y} r={handleSize} color="#4F46E5" />
        <Circle cx={bottomLeft.x} cy={bottomLeft.y} r={handleSize} color="#4F46E5" />
        <Circle cx={bottomRight.x} cy={bottomRight.y} r={handleSize} color="#4F46E5" />

        {/* Rotation handle */}
        <Circle cx={rotationHandle.x} cy={rotationHandle.y} r={handleSize} color="#10B981" />

        {/* Center point */}
        <Circle cx={center.x} cy={center.y} r={handleSize * 0.6} color="#FFFFFF" />
        <Circle
          cx={center.x}
          cy={center.y}
          r={handleSize * 0.6}
          color="#4F46E5"
          style="stroke"
          strokeWidth={1 / zoom}
        />
      </Canvas>
    </View>
  );
};
