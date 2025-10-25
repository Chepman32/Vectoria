import React, {useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity, ScrollView} from 'react-native';
import {Canvas, LinearGradient, vec, Rect} from '@shopify/react-native-skia';
import {useTheme} from '@/theme/ThemeProvider';
import {Gradient, GradientStop, FillType} from '@/types';
import {ColorPicker} from './ColorPicker';
import {Button} from './Button';
import {Slider} from './Slider';

interface GradientEditorPanelProps {
  gradient: Gradient | null;
  onUpdate: (gradient: Gradient) => void;
}

export const GradientEditorPanel: React.FC<GradientEditorPanelProps> = ({
  gradient,
  onUpdate,
}) => {
  const {colors, spacing, typography, borderRadius} = useTheme();
  const [selectedStopIndex, setSelectedStopIndex] = useState(0);

  const defaultGradient: Gradient = {
    type: 'linear',
    stops: [
      {offset: 0, color: '#FF0000'},
      {offset: 1, color: '#0000FF'},
    ],
    start: {x: 0, y: 0},
    end: {x: 100, y: 0},
  };

  const currentGradient = gradient || defaultGradient;
  const selectedStop = currentGradient.stops[selectedStopIndex];

  const addStop = () => {
    const newStop: GradientStop = {
      offset: 0.5,
      color: '#888888',
    };

    const newStops = [...currentGradient.stops, newStop].sort((a, b) => a.offset - b.offset);

    onUpdate({
      ...currentGradient,
      stops: newStops,
    });
  };

  const removeStop = (index: number) => {
    if (currentGradient.stops.length <= 2) return; // Must have at least 2 stops

    const newStops = currentGradient.stops.filter((_, i) => i !== index);
    onUpdate({
      ...currentGradient,
      stops: newStops,
    });

    if (selectedStopIndex >= newStops.length) {
      setSelectedStopIndex(newStops.length - 1);
    }
  };

  const updateStopColor = (color: string) => {
    const newStops = [...currentGradient.stops];
    newStops[selectedStopIndex] = {...newStops[selectedStopIndex], color};
    onUpdate({
      ...currentGradient,
      stops: newStops,
    });
  };

  const updateStopOffset = (offset: number) => {
    const newStops = [...currentGradient.stops];
    newStops[selectedStopIndex] = {...newStops[selectedStopIndex], offset};
    newStops.sort((a, b) => a.offset - b.offset);
    onUpdate({
      ...currentGradient,
      stops: newStops,
    });
  };

  return (
    <ScrollView
      style={[styles.container, {backgroundColor: colors.background.secondary}]}
      contentContainerStyle={{padding: spacing.lg, gap: spacing.lg}}
    >
      <View>
        <Text
          style={{
            fontSize: typography.fontSize.lg,
            fontWeight: typography.fontWeight.semibold,
            color: colors.text.primary,
            marginBottom: spacing.md,
          }}
        >
          Gradient Editor
        </Text>

        {/* Gradient Preview */}
        <View
          style={[
            styles.preview,
            {
              borderRadius: borderRadius.md,
              overflow: 'hidden',
              marginBottom: spacing.md,
            },
          ]}
        >
          <Canvas style={{width: '100%', height: 100}}>
            <Rect x={0} y={0} width={300} height={100}>
              <LinearGradient
                start={vec(0, 50)}
                end={vec(300, 50)}
                colors={currentGradient.stops.map((s) => s.color)}
                positions={currentGradient.stops.map((s) => s.offset)}
              />
            </Rect>
          </Canvas>
        </View>

        {/* Gradient Type */}
        <View style={[styles.typeSelector, {marginBottom: spacing.lg}]}>
          <Button
            title="Linear"
            onPress={() => onUpdate({...currentGradient, type: 'linear'})}
            variant={currentGradient.type === 'linear' ? 'primary' : 'outline'}
            style={{flex: 1}}
          />
          <Button
            title="Radial"
            onPress={() => onUpdate({...currentGradient, type: 'radial'})}
            variant={currentGradient.type === 'radial' ? 'primary' : 'outline'}
            style={{flex: 1}}
          />
        </View>

        {/* Stops List */}
        <View style={{marginBottom: spacing.lg}}>
          <View style={[styles.header, {marginBottom: spacing.md}]}>
            <Text
              style={{
                fontSize: typography.fontSize.base,
                fontWeight: typography.fontWeight.medium,
                color: colors.text.primary,
              }}
            >
              Color Stops
            </Text>
            <Button title="+ Add" onPress={addStop} size="small" variant="primary" />
          </View>

          <View style={{gap: spacing.sm}}>
            {currentGradient.stops.map((stop, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.stopItem,
                  {
                    backgroundColor:
                      selectedStopIndex === index ? colors.primary[100] : colors.background.primary,
                    borderRadius: borderRadius.md,
                    padding: spacing.md,
                    borderWidth: selectedStopIndex === index ? 2 : 1,
                    borderColor:
                      selectedStopIndex === index ? colors.primary[600] : colors.border.light,
                  },
                ]}
                onPress={() => setSelectedStopIndex(index)}
              >
                <View
                  style={[
                    styles.colorSwatch,
                    {
                      backgroundColor: stop.color,
                      borderRadius: borderRadius.sm,
                    },
                  ]}
                />
                <Text
                  style={{
                    flex: 1,
                    color: colors.text.primary,
                    fontSize: typography.fontSize.sm,
                  }}
                >
                  {Math.round(stop.offset * 100)}%
                </Text>
                {currentGradient.stops.length > 2 && (
                  <TouchableOpacity onPress={() => removeStop(index)}>
                    <Text style={{fontSize: typography.fontSize.lg}}>🗑</Text>
                  </TouchableOpacity>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Selected Stop Editor */}
        {selectedStop && (
          <View style={{gap: spacing.md}}>
            <Text
              style={{
                fontSize: typography.fontSize.base,
                fontWeight: typography.fontWeight.medium,
                color: colors.text.primary,
              }}
            >
              Edit Stop
            </Text>

            <ColorPicker
              color={selectedStop.color}
              onColorChange={updateStopColor}
              label="Color"
            />

            <Slider
              label="Position"
              value={selectedStop.offset}
              min={0}
              max={1}
              step={0.01}
              onValueChange={updateStopOffset}
              showValue
            />
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  preview: {
    width: '100%',
    height: 100,
  },
  typeSelector: {
    flexDirection: 'row',
    gap: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stopItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  colorSwatch: {
    width: 40,
    height: 40,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
});
